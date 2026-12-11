import { beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { financeInvoices, orders, productVariants, storeProducts, stores, users } from "@/db/schema";
import { createOrder } from "@/lib/domain/orders";
import { actorFromUser, type Actor } from "@/lib/domain/access";
import { signupMember } from "@/lib/domain/store-access";
import { catalogOwner } from "@/lib/domain/independent";
import { createProduct } from "@/lib/domain/products";
import { markInvoicePaid } from "@/lib/domain/finance";
import { encryptSecret } from "@/lib/security/crypto";
import { getContentDeclarationData, submitOrderToCarrier, type ShippingSubmissionInput } from "@/lib/shipping/submission";
import { freshDb } from "./setup";

let ctx: Awaited<ReturnType<typeof freshDb>>;
const cpf = "52998224725";
const cnpj = "11444777000161";
const shipment: ShippingSubmissionInput = {
  documentType: "CONTENT",
  serviceId: "SF:2",
  package: { height: 3, width: 25, length: 30, weightKg: 0.3 },
  insured: false,
};

beforeEach(async () => {
  ctx = await freshDb();
});

async function orderReadyForCarrier(provider: "SUPERFRETE" | "MELHOR_ENVIO" = "SUPERFRETE"): Promise<{ orderId: string; actor: Actor }> {
  const signup = await signupMember(ctx.db, {
    storeName: "Loja de Envio",
    ownerName: "Lojista de Teste",
    email: "lojista-envio@teste.com.br",
    password: "senha-segura-123",
    taxId: cpf,
    offer: "STORE_SUBDOMAIN",
    brand: "NEXTLEVEL_COMMERCE",
    independent: true,
  } as never);
  const actor = actorFromUser((await ctx.db.query.users.findFirst({ where: eq(users.id, signup.userId) }))!);
  const invoice = (await ctx.db.select().from(financeInvoices).where(eq(financeInvoices.storeId, signup.storeId)))[0]!;
  await markInvoicePaid(ctx.db, invoice.id);
  const { productId } = await createProduct(ctx.db, await catalogOwner(ctx.db, actor), {
    name: "Camisa de teste",
    sku: "ENVIO-1",
    categoryName: "Camisetas",
    costCents: 4000,
    suggestedPriceCents: 9900,
    minimumPriceCents: 8900,
    sizes: [{ size: "M", initialStock: 10 }],
  });
  await ctx.db.insert(storeProducts).values({
    storeId: signup.storeId,
    productId,
    priceCents: 9900,
    packPriceCents: null,
    active: true,
    featured: false,
  }).onConflictDoUpdate({
    target: [storeProducts.storeId, storeProducts.productId],
    set: { priceCents: 9900, active: true },
  });
  const variant = (await ctx.db.select().from(productVariants).where(eq(productVariants.productId, productId)))[0]!;
  const storeId = signup.storeId;
  await ctx.db.update(stores).set({
    cnpj,
    shippingProvider: provider,
    shippingStatus: "CONNECTED",
    shippingTokenEnc: encryptSecret("token-superfrete-teste"),
    shippingOriginZip: "01001000",
    shippingConfig: {
      freeFromCents: null,
      sender: {
        address: "Rua do Brás",
        number: "100",
        district: "Brás",
        city: "São Paulo",
        state: "SP",
      },
    },
  }).where(eq(stores.id, storeId));
  const created = await createOrder(ctx.db, {
    storeId,
    customer: { name: "Cliente de Teste", email: "cliente@example.com", phone: "11987654321", document: cpf },
    items: [{ productId, variantId: variant.id, quantity: 1 }],
    customerPaymentStatus: "PAID",
    shipping: {
      address: "Rua das Flores",
      number: "10",
      district: "Sé",
      city: "São Paulo",
      state: "SP",
      zip: "01001000",
      costCents: 2500,
      serviceName: provider === "SUPERFRETE" ? "SuperFrete PAC" : "Correios PAC",
      serviceId: provider === "SUPERFRETE" ? "SF:2" : "ME:1",
    },
  });
  return { orderId: created.orderId, actor };
}

describe("envio pendente à transportadora", () => {
  it("cria no carrinho sem pagar a etiqueta e gera declaração com os dados do pedido", async () => {
    const { orderId, actor } = await orderReadyForCarrier();
    const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
    const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(input), body: JSON.parse(String(init?.body)) as Record<string, unknown> });
      return new Response(JSON.stringify({ id: "envio-123", status: "pending", price: "10.50" }), { status: 201 });
    }) as typeof fetch;

    await expect(submitOrderToCarrier(actor, orderId, shipment, ctx.db, fetchImpl))
      .resolves.toMatchObject({ providerName: "SuperFrete", externalId: "envio-123", priceCents: 1050 });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe("https://api.superfrete.com/api/v0/cart");
    expect(calls[0]!.body).toMatchObject({
      service: 2,
      from: { company_document: cnpj, postal_code: "01001000" },
      to: { document: cpf, postal_code: "01001000" },
      options: { non_commercial: true },
    });
    expect(calls[0]!.url).not.toContain("checkout");

    const declaration = await getContentDeclarationData(actor, orderId, ctx.db);
    expect(declaration).toMatchObject({
      sender: { document: cnpj },
      recipient: { document: cpf },
      missing: [],
    });
    expect(declaration.products).toHaveLength(1);
    await expect(submitOrderToCarrier(actor, orderId, shipment, ctx.db, fetchImpl))
      .rejects.toThrow(/já foi enviado/);
    expect(calls).toHaveLength(1);
  });

  it("marca resultado incerto e bloqueia repetição até confirmação manual", async () => {
    const { orderId, actor } = await orderReadyForCarrier();
    const failingFetch = (async () => { throw new Error("conexão interrompida"); }) as typeof fetch;
    await expect(submitOrderToCarrier(actor, orderId, shipment, ctx.db, failingFetch))
      .rejects.toThrow(/Confira o painel/);
    expect((await ctx.db.query.orders.findFirst({ where: eq(orders.id, orderId) }))?.shippingSubmission?.status).toBe("UNKNOWN");

    const retryFetch = (async () => new Response(JSON.stringify({ id: "duplicado" }), { status: 201 })) as typeof fetch;
    await expect(submitOrderToCarrier(actor, orderId, shipment, ctx.db, retryFetch))
      .rejects.toThrow(/Confira o painel/);
  });

  it("cria envio no carrinho do Melhor Envio sem comprar a etiqueta", async () => {
    const { orderId, actor } = await orderReadyForCarrier("MELHOR_ENVIO");
    const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
    const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(input), body: JSON.parse(String(init?.body)) as Record<string, unknown> });
      return new Response(JSON.stringify({ id: 501, status: "pending" }), { status: 201 });
    }) as typeof fetch;

    await submitOrderToCarrier(actor, orderId, { ...shipment, serviceId: "ME:1" }, ctx.db, fetchImpl);
    expect(calls[0]!.url).toBe("https://www.melhorenvio.com.br/api/v2/me/cart");
    expect(calls[0]!.body).toMatchObject({
      service: 1,
      from: { company_document: cnpj, state_register: "ISENTO" },
      to: { document: cpf },
      options: { non_commercial: true },
    });
    expect(calls[0]!.url).not.toContain("checkout");
  });

  it("mantém o isolamento: outro lojista não consegue criar o envio", async () => {
    const { orderId } = await orderReadyForCarrier();
    const fetchImpl = (async () => new Response(JSON.stringify({ id: "nao-deve-criar" }), { status: 201 })) as typeof fetch;
    await expect(submitOrderToCarrier(ctx.actors.arena, orderId, shipment, ctx.db, fetchImpl))
      .rejects.toThrow();
  });

  it("pedido legado preso em 'aguardando recarga' (pago) consegue enviar à transportadora", async () => {
    const { orderId, actor } = await orderReadyForCarrier();
    await ctx.db.update(orders).set({ status: "AWAITING_CENTRAL_PAYMENT" }).where(eq(orders.id, orderId));
    const fetchImpl = (async () => new Response(JSON.stringify({ id: "envio-legado", status: "pending" }), { status: 201 })) as typeof fetch;
    await expect(submitOrderToCarrier(actor, orderId, shipment, ctx.db, fetchImpl))
      .resolves.toMatchObject({ providerName: "SuperFrete", externalId: "envio-legado" });
  });
});
