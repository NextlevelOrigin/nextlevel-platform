import { createHash } from "node:crypto";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { DomainError } from "@/lib/domain/errors";
import { getOrderForActor } from "@/lib/domain/orders";
import { type Actor } from "@/lib/domain/access";
import { storeModality } from "@/lib/domain/order-policy";
import { normalizeTaxId } from "@/lib/domain/store-access";
import { newId } from "@/lib/ids";
import { decryptSecret, encryptSecret } from "@/lib/security/crypto";
import { getDb, type Database } from "@/db/client";
import { orderEvents, orderItems, orders, products } from "@/db/schema";
import {
  isZip,
  parseShippingConfig,
  quoteShipping,
  shippingConnectionForStore,
} from "./quote";
import type { ShippingProviderKey } from "./providers";
import { timeoutSignal } from "@/lib/http-timeout";

type OrderActor = Actor;
type CarrierProvider = Extract<ShippingProviderKey, "SUPERFRETE" | "MELHOR_ENVIO">;

const requestSchema = z.object({
  documentType: z.enum(["CONTENT", "INVOICE"]),
  invoiceKey: z.string().trim().optional(),
  recipientDocument: z.string().trim().optional(),
  serviceId: z.string().trim().min(1),
  package: z.object({
    height: z.number().int().min(1).max(200),
    width: z.number().int().min(1).max(200),
    length: z.number().int().min(1).max(200),
    weightKg: z.number().min(0.01).max(30),
  }),
  insured: z.boolean().default(false),
  confirmRetry: z.boolean().default(false),
});
export type ShippingSubmissionInput = z.input<typeof requestSchema>;

export type ShippingSubmissionPreview = {
  provider: CarrierProvider;
  providerName: string;
  orderId: string;
  paymentStatus: string;
  submission: {
    status: "CREATING" | "CREATED" | "UNKNOWN";
    documentType?: "CONTENT" | "INVOICE";
    externalId?: string;
    externalStatus?: string;
    priceCents?: number;
    createdAt: string;
  } | null;
  canRetry: boolean;
  recipientDocumentPresent: boolean;
  missing: string[];
  serviceOptions: Array<{ serviceId: string; name: string; priceCents: number }>;
  selectedServiceId: string | null;
  parcel: { height: number; width: number; length: number; weightG: number; estimated: boolean };
  declaration: {
    products: Array<{ name: string; quantity: number; unitValueCents: number }>;
    totalCents: number;
  };
};

export type ContentDeclarationData = {
  orderNumber: number;
  createdAt: Date | string;
  sender: { name: string; document: string; phone: string; address: string; number: string; complement: string; district: string; city: string; state: string; zip: string };
  recipient: { name: string; document: string; phone: string; email: string; address: string; number: string; complement: string; district: string; city: string; state: string; zip: string };
  products: ShippingSubmissionPreview["declaration"]["products"];
  totalCents: number;
  missing: string[];
};

type LoadedOrder = Awaited<ReturnType<typeof getOrderForActor>>;

type Context = {
  data: LoadedOrder;
  provider: CarrierProvider;
  providerName: string;
  token: string;
  originZip: string | null;
  sender: ReturnType<typeof parseShippingConfig>["sender"];
  senderDocument: string | null;
  senderDocumentInvalid: boolean;
  recipientDocument: string | null;
  missing: string[];
  canRetry: boolean;
  parcel: { height: number; width: number; length: number; weightG: number; estimated: boolean };
  declaration: ShippingSubmissionPreview["declaration"];
  selectedServiceId: string | null;
};

function providerLabel(provider: CarrierProvider): string {
  return provider === "SUPERFRETE" ? "SuperFrete" : "Melhor Envio";
}

function serviceProvider(serviceId: string): CarrierProvider | null {
  if (serviceId.startsWith("SF:")) return "SUPERFRETE";
  if (serviceId.startsWith("ME:")) return "MELHOR_ENVIO";
  return null;
}

function digits(value: string | null | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}

function normalizePhone(value: string | null | undefined): string {
  const phone = digits(value);
  return phone.startsWith("55") && phone.length === 13 ? phone.slice(2) : phone;
}

function orderItemsToDeclaration(
  items: Array<typeof orderItems.$inferSelect>,
  subtotalCents: number,
  discountCents: number,
): ShippingSubmissionPreview["declaration"] {
  const remainingGross = items.reduce((sum, item) => sum + item.lineTotalCents, 0);
  let remainingNet = Math.max(0, subtotalCents - discountCents);
  let remainingLineGross = remainingGross;
  let totalCents = 0;
  const declarationProducts = items.map((item, index) => {
    const gross = item.lineTotalCents;
    const lineTotal = index === items.length - 1
      ? remainingNet
      : remainingLineGross > 0
        ? Math.round((remainingNet * gross) / remainingLineGross)
        : 0;
    remainingNet -= lineTotal;
    remainingLineGross -= gross;
    const piecesPerUnit = item.piecesPerUnit ?? 1;
    const quantity = item.quantity * piecesPerUnit;
    const unitValueCents = quantity > 0 ? Math.round(lineTotal / quantity) : 0;
    totalCents += unitValueCents * quantity;
    return {
      name: item.label || item.productName,
      quantity,
      unitValueCents,
    };
  });
  return { products: declarationProducts, totalCents };
}

function legacyServiceId(provider: CarrierProvider, service: string | null): string | null {
  if (!service) return null;
  const normalized = service.toLocaleLowerCase("pt-BR");
  if (provider === "SUPERFRETE") {
    if (normalized.includes("sedex")) return "SF:1";
    if (normalized.includes("pac")) return "SF:2";
    if (normalized.includes("mini")) return "SF:17";
  }
  return null;
}

export async function getContentDeclarationData(
  actor: OrderActor,
  orderId: string,
  database?: Database,
): Promise<ContentDeclarationData> {
  const activeDatabase = database ?? await getDb();
  const data = await getOrderForActor(activeDatabase, actor, orderId);
  if (actor.role !== "STORE_OWNER" || actor.storeId !== data.order.storeId) {
    throw new DomainError("FORBIDDEN", "Somente o lojista responsável pode consultar esta declaração.");
  }
  if (await storeModality(activeDatabase, data.order.storeId) !== "INDEPENDENT") {
    throw new DomainError("FORBIDDEN", "A declaração está disponível para pedidos da loja própria.");
  }
  if (data.order.customerPaymentStatus !== "PAID" || data.order.shippingSubmission?.documentType !== "CONTENT") {
    throw new DomainError("CONFLICT", "A declaração só fica disponível após criar o envio com declaração de conteúdo.");
  }
  if (!data.store) throw new DomainError("NOT_FOUND", "Não encontramos a loja deste pedido.");

  const sender = parseShippingConfig(data.store.shippingConfig).sender;
  const senderName = data.store.legalName?.trim() || data.store.name.trim();
  const senderDocumentRaw = data.store.cnpj || data.store.taxId;
  let senderDocument = "";
  let recipientDocument = data.order.shippingRecipientDocumentEnc
    ? decryptSecret(data.order.shippingRecipientDocumentEnc) ?? ""
    : "";
  try {
    if (senderDocumentRaw) senderDocument = normalizeTaxId(senderDocumentRaw);
  } catch (error) {
    if (!(error instanceof DomainError)) throw error;
  }
  if (recipientDocument) {
    try {
      recipientDocument = normalizeTaxId(recipientDocument);
    } catch (error) {
      if (!(error instanceof DomainError)) throw error;
      recipientDocument = "";
    }
  }

  const connection = await shippingConnectionForStore(activeDatabase, data.order.storeId);
  const missing: string[] = [];
  if (!senderDocument) missing.push("CPF/CNPJ do remetente");
  if (!sender?.address.trim()) missing.push("rua do remetente");
  if (!sender?.number.trim()) missing.push("número do remetente");
  if (!sender?.district.trim()) missing.push("bairro do remetente");
  if (!sender?.city.trim()) missing.push("cidade do remetente");
  if (!sender?.state.trim()) missing.push("UF do remetente");
  if (digits(connection.originZip).length !== 8) missing.push("CEP de origem");
  if (!recipientDocument) missing.push("CPF/CNPJ do destinatário");
  if (!data.order.shippingAddress?.trim()) missing.push("rua do destinatário");
  if (!data.order.shippingNumber?.trim()) missing.push("número do destinatário");
  if (!data.order.shippingDistrict?.trim()) missing.push("bairro do destinatário");
  if (!data.order.shippingCity?.trim()) missing.push("cidade do destinatário");
  if (!data.order.shippingState?.trim()) missing.push("UF do destinatário");
  if (digits(data.order.shippingZip).length !== 8) missing.push("CEP do destinatário");

  const declaration = orderItemsToDeclaration(data.items, data.order.subtotalCents, data.order.discountCents);
  return {
    orderNumber: data.order.number,
    createdAt: data.order.createdAt,
    sender: {
      name: senderName,
      document: senderDocument,
      phone: data.store.whatsapp ?? "",
      address: sender?.address ?? "",
      number: sender?.number ?? "",
      complement: sender?.complement ?? "",
      district: sender?.district ?? "",
      city: sender?.city ?? "",
      state: sender?.state ?? "",
      zip: digits(connection.originZip),
    },
    recipient: {
      name: data.order.customerName,
      document: recipientDocument,
      phone: data.order.customerPhone ?? "",
      email: data.order.customerEmail,
      address: data.order.shippingAddress ?? "",
      number: data.order.shippingNumber ?? "",
      complement: data.order.shippingComplement ?? "",
      district: data.order.shippingDistrict ?? "",
      city: data.order.shippingCity ?? "",
      state: data.order.shippingState ?? "",
      zip: digits(data.order.shippingZip),
    },
    products: declaration.products,
    totalCents: declaration.totalCents,
    missing,
  };
}

async function loadContext(actor: OrderActor, orderId: string, database: Database): Promise<Context> {
  const data = await getOrderForActor(database, actor, orderId);
  if (actor.role !== "STORE_OWNER" || actor.storeId !== data.order.storeId) {
    throw new DomainError("FORBIDDEN", "Somente o lojista responsável pode enviar este pedido.");
  }
  if (data.order.status === "CANCELED" || data.order.customerPaymentStatus === "REFUNDED") {
    throw new DomainError("CONFLICT", "Este pedido não pode ser enviado porque foi cancelado ou estornado.");
  }
  if (data.order.customerPaymentStatus !== "PAID") {
    throw new DomainError("CONFLICT", "Só é possível preparar o envio de um pedido pago.");
  }
  if (await storeModality(database, data.order.storeId) !== "INDEPENDENT") {
    throw new DomainError("FORBIDDEN", "O envio pela transportadora está disponível para pedidos da loja própria.");
  }
  if (!data.store) throw new DomainError("NOT_FOUND", "Não encontramos a loja deste pedido.");

  const connection = await shippingConnectionForStore(database, data.order.storeId);
  if (!connection?.token || (connection.provider !== "SUPERFRETE" && connection.provider !== "MELHOR_ENVIO")) {
    throw new DomainError("CONFLICT", "Conecte o SuperFrete ou o Melhor Envio nas configurações de frete antes de continuar.");
  }
  const provider = connection.provider;
  const sender = parseShippingConfig(data.store.shippingConfig).sender;
  const rawSenderDocument = data.store.cnpj || data.store.taxId;
  let senderDocument: string | null = null;
  let senderDocumentInvalid = false;
  if (rawSenderDocument) {
    try {
      senderDocument = normalizeTaxId(rawSenderDocument);
    } catch (error) {
      if (!(error instanceof DomainError)) throw error;
      senderDocumentInvalid = true;
    }
  }

  const recipientDocument = data.order.shippingRecipientDocumentEnc
    ? decryptSecret(data.order.shippingRecipientDocumentEnc)
    : null;
  const items = data.items;
  if (!items.length) throw new DomainError("CONFLICT", "O pedido não tem produtos para preparar o envio.");

  const productIds = [...new Set(items.map((item) => item.productId))];
  const currentProducts = productIds.length
    ? await database.select().from(products).where(inArray(products.id, productIds))
    : [];
  const productById = new Map(currentProducts.map((product) => [product.id, product]));
  const estimated = items.some((item) =>
    item.weightG == null || item.heightCm == null || item.widthCm == null || item.lengthCm == null,
  );
  const parcelTotals = items.reduce((result, item) => {
    const product = productById.get(item.productId);
    const quantity = item.quantity * (item.piecesPerUnit ?? 1);
    result.weightG += (item.weightG ?? product?.weightG ?? 0) * quantity;
    result.height += (item.heightCm ?? product?.heightCm ?? 0) * quantity;
    result.width = Math.max(result.width, item.widthCm ?? product?.widthCm ?? 0);
    result.length = Math.max(result.length, item.lengthCm ?? product?.lengthCm ?? 0);
    return result;
  }, { weightG: 0, height: 0, width: 1, length: 1 });
  const declaration = orderItemsToDeclaration(items, data.order.subtotalCents, data.order.discountCents);
  const missing: string[] = [];
  if (!data.store.name.trim()) missing.push("nome da loja");
  if (!senderDocument || senderDocumentInvalid) missing.push("CPF/CNPJ válido do remetente");
  if (!sender?.address.trim()) missing.push("rua do remetente");
  if (!sender?.number.trim()) missing.push("número do endereço do remetente");
  if (!sender?.district.trim()) missing.push("bairro do remetente");
  if (!sender?.city.trim()) missing.push("cidade do remetente");
  if (!sender?.state.trim()) missing.push("UF do remetente");
  if (digits(connection.originZip).length !== 8) missing.push("CEP de origem");
  if (!recipientDocument) missing.push("CPF/CNPJ do destinatário");
  if (!data.order.shippingAddress?.trim()) missing.push("rua do destinatário");
  if (!data.order.shippingNumber?.trim()) missing.push("número do endereço do destinatário");
  if (!data.order.shippingDistrict?.trim()) missing.push("bairro do destinatário");
  if (!data.order.shippingCity?.trim()) missing.push("cidade do destinatário");
  if (!data.order.shippingState?.trim()) missing.push("UF do destinatário");
  if (digits(data.order.shippingZip).length !== 8) missing.push("CEP do destinatário");
  if (!data.order.customerName?.trim()) missing.push("nome do destinatário");
  if (!data.store.legalName?.trim() && !data.store.name.trim()) missing.push("nome do remetente");

  const submission = data.order.shippingSubmission;
  const canRetry = !!submission
    && submission.status !== "CREATED"
    && (submission.status === "UNKNOWN" || Date.now() - Date.parse(submission.createdAt) > 5 * 60_000);
  const oldProvider = submission?.provider;
  if (oldProvider && oldProvider !== provider) {
    throw new DomainError("CONFLICT", "A transportadora deste envio foi alterada. Confira o envio anterior antes de tentar novamente.");
  }

  return {
    data,
    provider,
    providerName: providerLabel(provider),
    token: connection.token,
    originZip: connection.originZip,
    sender,
    senderDocument,
    senderDocumentInvalid,
    recipientDocument,
    missing,
    canRetry,
    parcel: {
      height: Math.max(1, Math.min(200, parcelTotals.height)),
      width: Math.max(1, Math.min(200, parcelTotals.width)),
      length: Math.max(1, Math.min(200, parcelTotals.length)),
      weightG: Math.max(1, parcelTotals.weightG),
      estimated,
    },
    declaration,
    selectedServiceId: data.order.shippingServiceId
      && serviceProvider(data.order.shippingServiceId) === provider
      ? data.order.shippingServiceId
      : legacyServiceId(provider, data.order.shippingService),
  };
}

async function availableServices(context: Context, database: Database) {
  if (context.selectedServiceId) {
    return [{
      serviceId: context.selectedServiceId,
      name: context.data.order.shippingService || context.selectedServiceId,
      priceCents: context.data.order.shippingCents ?? 0,
    }];
  }
  const toZip = context.data.order.shippingZip ?? "";
  if (!isZip(toZip)) return [];
  const quote = await quoteShipping(database, {
    storeId: context.data.order.storeId,
    toZip,
    items: context.data.items.map((item) => ({
      productId: item.productId,
      variantId: item.variantId ?? undefined,
      packId: item.packId ?? undefined,
      quantity: item.quantity,
    })),
  });
  const prefix = context.provider === "SUPERFRETE" ? "SF:" : "ME:";
  return quote.options
    .filter((option) => option.kind === "CARRIER" && option.serviceId.startsWith(prefix))
    .map((option) => ({
      serviceId: option.serviceId,
      name: option.name,
      priceCents: option.priceCents,
    }));
}

export async function getShippingSubmissionPreview(
  actor: OrderActor,
  orderId: string,
  database?: Database,
): Promise<ShippingSubmissionPreview> {
  const activeDatabase = database ?? await getDb();
  const context = await loadContext(actor, orderId, activeDatabase);
  const serviceOptions = await availableServices(context, activeDatabase);
  return {
    provider: context.provider,
    providerName: context.providerName,
    orderId,
    paymentStatus: context.data.order.customerPaymentStatus,
    submission: context.data.order.shippingSubmission,
    canRetry: !!context.data.order.shippingSubmission
      && context.data.order.shippingSubmission.status !== "CREATED"
      && (context.data.order.shippingSubmission.status === "UNKNOWN"
        || Date.now() - Date.parse(context.data.order.shippingSubmission.createdAt) > 5 * 60_000),
    recipientDocumentPresent: !!context.recipientDocument,
    missing: context.missing,
    serviceOptions,
    selectedServiceId: serviceOptions.find((option) => option.serviceId === context.selectedServiceId)?.serviceId ?? null,
    parcel: context.parcel,
    declaration: context.declaration,
  };
}

function assertWithin(value: string, maximum: number, label: string): void {
  if (value.length > maximum) {
    throw new DomainError("VALIDATION", `${label} excede o limite aceito pela transportadora (${maximum} caracteres).`);
  }
}

function required(value: string | null | undefined, label: string): string {
  const result = value?.trim();
  if (!result) throw new DomainError("VALIDATION", `Informe ${label} antes de enviar o pedido.`);
  return result;
}

function validateProviderDocument(value: string, label: string): string {
  try {
    return normalizeTaxId(value);
  } catch (error) {
    if (!(error instanceof DomainError)) throw error;
    throw new DomainError("VALIDATION", `Informe um CPF ou CNPJ válido para ${label}.`);
  }
}

function extractCarrierResult(payload: unknown): { id: string | null; status: string | null; priceCents: number | null } {
  if (!payload || typeof payload !== "object") return { id: null, status: null, priceCents: null };
  const value = payload as Record<string, unknown>;
  const data = value.data && typeof value.data === "object" ? value.data as Record<string, unknown> : {};
  const result = value.result && typeof value.result === "object" ? value.result as Record<string, unknown> : {};
  const id = value.id ?? data.id ?? result.id;
  const status = value.status ?? data.status ?? result.status;
  const rawPrice = value.price ?? data.price ?? result.price ?? value.total ?? data.total;
  const parsedPrice = typeof rawPrice === "number" ? rawPrice : typeof rawPrice === "string" ? Number(rawPrice) : NaN;
  return {
    id: typeof id === "string" || typeof id === "number" ? String(id) : null,
    status: typeof status === "string" ? status : null,
    priceCents: Number.isFinite(parsedPrice) ? Math.round(parsedPrice * 100) : null,
  };
}

function eventMessage(provider: CarrierProvider, externalId: string): string {
  return `Envio criado no ${providerLabel(provider)} (${externalId}). A etiqueta ainda aguarda pagamento pelo lojista na plataforma da transportadora.`;
}

async function markSubmission(
  database: Database,
  orderId: string,
  claimAt: string,
  submission: NonNullable<LoadedOrder["order"]["shippingSubmission"]>,
): Promise<void> {
  await database
    .update(orders)
    .set({ shippingSubmission: submission, updatedAt: new Date().toISOString() })
    .where(and(
      eq(orders.id, orderId),
      sql`${orders.shippingSubmission}->>'createdAt' = ${claimAt}`,
    ));
}

export async function submitOrderToCarrier(
  actor: OrderActor,
  orderId: string,
  rawInput: ShippingSubmissionInput,
  database?: Database,
  fetchImpl: typeof fetch = fetch,
): Promise<{ providerName: string; externalId: string; externalStatus: string | null; priceCents: number | null }> {
  const activeDatabase = database ?? await getDb();
  const input = requestSchema.parse(rawInput);
  const context = await loadContext(actor, orderId, activeDatabase);
  if (input.documentType === "INVOICE" && !/^\d{44}$/.test(input.invoiceKey ?? "")) {
    throw new DomainError("VALIDATION", "Informe a chave de acesso de 44 dígitos da NF-e.");
  }
  if (input.documentType === "INVOICE" && context.provider === "MELHOR_ENVIO"
    && !context.sender?.stateRegister.trim()) {
    throw new DomainError("VALIDATION", "Informe a Inscrição Estadual ou ISENTO nos dados do remetente.");
  }

  const chosenService = input.serviceId;
  if (serviceProvider(chosenService) !== context.provider) {
    throw new DomainError("VALIDATION", "O serviço escolhido não pertence à transportadora conectada.");
  }
  const serviceOptions = await availableServices(context, activeDatabase);
  const selectedService = serviceOptions.find((option) => option.serviceId === chosenService);
  if (!selectedService) {
    throw new DomainError("CONFLICT", "Este serviço não está disponível para o pedido. Atualize a cotação e escolha outro.");
  }
  if (context.data.order.shippingServiceId
    && serviceProvider(context.data.order.shippingServiceId) === context.provider
    && context.data.order.shippingServiceId !== chosenService) {
    throw new DomainError("CONFLICT", "O serviço selecionado difere do serviço escolhido no checkout.");
  }

  const recipientDocument = input.recipientDocument
    ? validateProviderDocument(input.recipientDocument, "o destinatário")
    : context.recipientDocument
      ? validateProviderDocument(context.recipientDocument, "o destinatário")
      : null;
  if (!recipientDocument) {
    throw new DomainError("VALIDATION", "Informe o CPF/CNPJ do destinatário para gerar a documentação de envio.");
  }
  const missing = context.missing.filter((item) => item !== "CPF/CNPJ do destinatário");
  if (missing.length) {
    throw new DomainError("VALIDATION", `Complete os dados antes de enviar: ${missing.join(", ")}.`);
  }
  const senderDocument = validateProviderDocument(required(context.senderDocument, "o CPF/CNPJ do remetente"), "o remetente");
  const data = context.data;
  const store = data.store!;
  const sender = context.sender!;
  const recipientName = required(data.order.customerName, "o nome do destinatário");
  const senderName = store.legalName?.trim() || store.name.trim();
  const fullSenderName = senderName.split(/\s+/).length > 1 ? senderName : `Loja ${senderName}`;
  const senderZip = digits(context.originZip);
  const recipientPhone = normalizePhone(data.order.customerPhone);
  const senderPhone = normalizePhone(store.whatsapp);
  const contentProducts = context.declaration.products.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unitary_value: item.unitValueCents / 100,
  }));
  const declaredValue = context.declaration.totalCents / 100;
  const dimensions = input.package;
  const existing = data.order.shippingSubmission;
  if (existing?.status === "CREATED") {
    throw new DomainError("CONFLICT", "Este pedido já foi enviado à transportadora. Confira o envio existente antes de continuar.");
  }
  if (existing && !context.canRetry) {
    throw new DomainError("CONFLICT", "O envio ainda está em processamento. Aguarde alguns minutos antes de verificar novamente.");
  }
  if (existing && !input.confirmRetry) {
    throw new DomainError("CONFLICT", "Não foi possível confirmar o resultado anterior. Confira o painel da transportadora; só repita se não houver envio criado.");
  }

  const now = new Date();
  const claimAt = now.toISOString();
  const claim = {
    provider: context.provider,
    status: "CREATING" as const,
    documentType: input.documentType,
    createdAt: claimAt,
  };
  const requestId = createHash("sha256").update(`${orderId}:${claimAt}`).digest("hex").slice(0, 20);
  const platformTag = {
    platform: "NextLevel Commerce",
    order_id: orderId,
    request_id: requestId,
  };
  const from = {
    name: fullSenderName,
    document: senderDocument.length === 11 ? senderDocument : "",
    company_document: senderDocument.length === 14 ? senderDocument : "",
    phone: senderPhone,
    email: store.contactEmail || "",
    address: required(sender.address, "a rua do remetente"),
    number: required(sender.number, "o número do remetente"),
    complement: sender.complement || "",
    district: required(sender.district, "o bairro do remetente"),
    city: required(sender.city, "a cidade do remetente"),
    state_abbr: required(sender.state, "a UF do remetente").toUpperCase(),
    postal_code: senderZip,
    country_id: "BR",
  };
  const to = {
    name: recipientName,
    document: recipientDocument.length === 11 ? recipientDocument : "",
    company_document: recipientDocument.length === 14 ? recipientDocument : "",
    phone: recipientPhone,
    email: data.order.customerEmail,
    address: required(data.order.shippingAddress, "a rua do destinatário"),
    number: required(data.order.shippingNumber, "o número do destinatário"),
    complement: data.order.shippingComplement || "",
    district: required(data.order.shippingDistrict, "o bairro do destinatário"),
    city: required(data.order.shippingCity, "a cidade do destinatário"),
    state_abbr: required(data.order.shippingState, "a UF do destinatário").toUpperCase(),
    postal_code: digits(data.order.shippingZip),
    country_id: "BR",
  };
  for (const [value, maximum, label] of [
    [from.name, 50, "Nome do remetente"],
    [to.name, 50, "Nome do destinatário"],
    [from.address, 50, "Rua do remetente"],
    [to.address, 50, "Rua do destinatário"],
    [from.number, 10, "Número do remetente"],
    [to.number, 10, "Número do destinatário"],
  ] as const) assertWithin(value, maximum, label);

  const volume = {
    height: dimensions.height,
    width: dimensions.width,
    length: dimensions.length,
    weight: dimensions.weightKg,
  };
  const options = {
    insurance_value: input.insured ? declaredValue : 0,
    receipt: false,
    own_hand: false,
    reverse: false,
    non_commercial: input.documentType === "CONTENT",
  };
  const payload = context.provider === "SUPERFRETE"
    ? {
      service: Number(chosenService.slice(3)),
      from,
      to,
      volumes: [volume],
      options: {
        ...options,
        platform: "NextLevel Commerce",
        tags: [platformTag],
        ...(input.documentType === "CONTENT"
          ? { products: contentProducts }
          : { invoice: { key: input.invoiceKey } }),
      },
    }
    : {
      service: Number(chosenService.slice(3)),
      from: {
        ...from,
        state_register: sender.stateRegister?.trim() || "ISENTO",
      },
      to,
      products: contentProducts,
      volumes: [volume],
      options: {
        ...options,
        insurance_value: input.insured ? declaredValue : 0,
        tags: [platformTag],
        ...(input.documentType === "CONTENT"
          ? {}
          : { invoice: { key: input.invoiceKey } }),
      },
    };

  const encryptedDocument = data.order.shippingRecipientDocumentEnc
    && recipientDocument === context.recipientDocument
    ? data.order.shippingRecipientDocumentEnc
    : encryptSecret(recipientDocument);
  const claimCondition = existing
    ? and(
      eq(orders.id, orderId),
      sql`${orders.shippingSubmission}->>'status' in ('UNKNOWN', 'CREATING')`,
      sql`${orders.shippingSubmission}->>'createdAt' = ${existing.createdAt}`,
    )
    : and(eq(orders.id, orderId), isNull(orders.shippingSubmission));
  const claimed = await activeDatabase.update(orders).set({
    shippingSubmission: claim,
    shippingRecipientDocumentEnc: encryptedDocument,
    updatedAt: claimAt,
  }).where(claimCondition).returning({ id: orders.id });
  if (!claimed.length) {
    throw new DomainError("CONFLICT", "Outro envio foi iniciado ao mesmo tempo. Atualize o pedido antes de continuar.");
  }

  const baseUrl = context.provider === "SUPERFRETE"
    ? process.env.SUPERFRETE_API_URL || "https://api.superfrete.com"
    : process.env.MELHOR_ENVIO_API_URL || "https://www.melhorenvio.com.br";
  const endpoint = context.provider === "SUPERFRETE"
    ? `${baseUrl}/api/v0/cart`
    : `${baseUrl}/api/v2/me/cart`;
  let response: Response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${context.token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "NextLevel Commerce (suporte@nextlevelgroup.com.br)",
      },
      body: JSON.stringify(payload),
      signal: timeoutSignal(),
    });
  } catch {
    await markSubmission(activeDatabase, orderId, claimAt, { ...claim, status: "UNKNOWN" });
    throw new DomainError("CONFLICT", "A conexão caiu durante o envio. Confira o painel da transportadora antes de tentar novamente.");
  }

  let responseBody: unknown = null;
  try {
    responseBody = await response.json();
  } catch {
    responseBody = null;
  }
  if (!response.ok) {
    if (response.status >= 500) {
      await markSubmission(activeDatabase, orderId, claimAt, { ...claim, status: "UNKNOWN" });
      throw new DomainError("CONFLICT", "A transportadora não confirmou se criou o envio. Confira o painel antes de repetir.");
    }
    await activeDatabase.update(orders)
      .set({ shippingSubmission: null, updatedAt: new Date().toISOString() })
      .where(and(eq(orders.id, orderId), sql`${orders.shippingSubmission}->>'createdAt' = ${claimAt}`));
    throw new DomainError("VALIDATION", `A transportadora recusou o pedido (HTTP ${response.status}). Revise endereço, documento e dimensões.`);
  }

  const carrierResult = extractCarrierResult(responseBody);
  if (!carrierResult.id) {
    await markSubmission(activeDatabase, orderId, claimAt, { ...claim, status: "UNKNOWN" });
    throw new DomainError("CONFLICT", "A transportadora respondeu sem confirmar o envio. Confira o painel antes de repetir.");
  }

  const externalId = carrierResult.id;
  const completed = {
    ...claim,
    status: "CREATED" as const,
    externalId,
    ...(carrierResult.status ? { externalStatus: carrierResult.status } : {}),
    ...(carrierResult.priceCents != null ? { priceCents: carrierResult.priceCents } : {}),
  };

  await activeDatabase.transaction(async (tx) => {
    const updated = await tx.update(orders)
      .set({ shippingSubmission: completed, updatedAt: new Date().toISOString() })
      .where(and(eq(orders.id, orderId), sql`${orders.shippingSubmission}->>'createdAt' = ${claimAt}`))
      .returning({ id: orders.id });
    if (!updated.length) throw new DomainError("CONFLICT", "O envio foi criado, mas o pedido mudou. Entre em contato com o suporte antes de repetir.");
    await tx.insert(orderEvents).values({
      id: newId("evt"),
      orderId,
      type: "SHIPPING_SUBMITTED",
      message: eventMessage(context.provider, externalId),
      actorRole: actor.role,
    });
  });

  return {
    providerName: context.providerName,
    externalId,
    externalStatus: carrierResult.status,
    priceCents: carrierResult.priceCents,
  };
}

