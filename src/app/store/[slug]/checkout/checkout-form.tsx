"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Lock, CreditCard, QrCode, Truck, UserRound } from "lucide-react";
import { useCart } from "@/components/storefront/cart-context";
import { SfButton } from "@/components/storefront/sf-button";
import { ProductArt } from "@/components/app/product-art";
import { formatBRL } from "@/lib/money";
import { BarraDoMix, mixRelevante } from "@/components/storefront/barra-do-mix";
import { AvisoGradeLivre } from "@/components/storefront/matriz-do-modelo";
import { placeStorefrontOrderAction, quoteShippingAction, previewDiscountAction, salvarCarrinhoAction } from "@/app/actions/storefront";
import type { ShippingQuote } from "@/lib/shipping/quote";
import { cn } from "@/lib/utils";
import { MAX_PARCELAS_LOJA } from "@/lib/pagamento-loja";
import { utmGuardada } from "@/components/storefront/contador-de-visitas";

const input = "h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-neutral-900";

/** Resumo curto do carrinho (não é segurança): muda a chave quando o carrinho muda, para nunca reaproveitar um pedido de outra compra. */
function fingerprint(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** `aceitaCartao`: loja da Commerce (Pix e cartão parcelado, D178); sem ele, só Pix (SuperDrop). */
export function CheckoutForm({ slug, storeName, minOrderCents = 0, aceitaCartao = false, lembrete = false, themeKey, paymentOnlineConfigured = true }: { slug: string; storeName: string; minOrderCents?: number; aceitaCartao?: boolean; lembrete?: boolean; themeKey?: string; paymentOnlineConfigured?: boolean }) {
  const cart = useCart();
  const router = useRouter();
  const stadium = themeKey === "arquibancada";
  const checkoutInput = cn(input, stadium && "border-[var(--sf-border)] bg-[var(--sf-background)] text-[var(--sf-text)] placeholder:text-[var(--sf-muted)] focus:border-[var(--sf-accent)]");
  const [f, setF] = React.useState({ name: "", email: "", phone: "", document: "", zip: "", address: "", number: "", complement: "", district: "", city: "", state: "SP", marketingOptIn: false });
  // Carrinho abandonado (D186): só com o "sim" do cliente; guarda o carrinho quando o e-mail está preenchido.
  const [lembrar, setLembrar] = React.useState(false);
  const guardar = (sim: boolean, email: string) => {
    if (!lembrete || !sim || !/^\S+@\S+\.\S+$/.test(email) || !cart.lines.length) return;
    void salvarCarrinhoAction(slug, { email, name: f.name || undefined, consent: true, items: cart.lines.map((l) => ({ productId: l.productId, variantId: l.variantId, packId: l.packId, quantity: l.quantity })) });
  };
  const [payment, setPayment] = React.useState<"pix" | "card">("pix");
  const [pending, start] = React.useTransition();
  // Uma chave por tentativa de compra: reenviar a mesma compra devolve o mesmo pedido. Muda se o carrinho mudar.
  const [attemptId] = React.useState(() => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`));
  const zipDigits = f.zip.replace(/\D/g, "");
  const cartKey = cart.lines.map((l) => `${l.productId}:${l.variantId ?? ""}:${l.packId ?? ""}:${l.quantity}`).join("|");
  const quoteKey = zipDigits.length === 8 && cartKey ? `${zipDigits}|${cartKey}` : "";
  // Resultado da cotação guardado com a chave (CEP + carrinho) a que pertence: se a chave muda, o resultado antigo deixa de valer.
  const [quote, setQuote] = React.useState<{ key: string; options: ShippingQuote[]; error: string | null; picked: string; degraded: boolean }>({ key: "", options: [], error: null, picked: "", degraded: false });
  const current = quote.key === quoteKey && quoteKey ? quote : null;
  const options = current?.options ?? [];
  const quoteError = current?.error ?? null;
  const quoteDegraded = current?.degraded ?? false;
  const quoting = !!quoteKey && !current;
  const serviceId = current?.picked ?? "";
  const chosen = options.find((o) => o.serviceId === serviceId) ?? null;
  const shipping = chosen?.priceCents ?? 0;
  React.useEffect(() => {
    if (!quoteKey) return;
    let alive = true;
    quoteShippingAction(slug, { zip: zipDigits, items: cart.lines.map((l) => ({ productId: l.productId, variantId: l.variantId, packId: l.packId, quantity: l.quantity })) }).then((r) => {
      if (!alive) return;
      setQuote(r.ok ? { key: quoteKey, options: r.data.options, error: null, picked: r.data.options[0]?.serviceId ?? "", degraded: r.data.degraded } : { key: quoteKey, options: [], error: r.error, picked: "", degraded: false });
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- quoteKey resume CEP e carrinho
  }, [quoteKey, slug]);
  const [codeInput, setCodeInput] = React.useState("");
  const [appliedRaw, setApplied] = React.useState<{ key: string; code: string; cents: number } | null>(null);
  const applied = appliedRaw && appliedRaw.key === cartKey ? appliedRaw : null; // trocou o carrinho: o cupom precisa ser aplicado de novo
  const discount = applied?.cents ?? 0;
  const applyCode = () => start(async () => {
    const r = await previewDiscountAction(slug, codeInput, cart.lines.map((l) => ({ productId: l.productId, variantId: l.variantId, packId: l.packId, quantity: l.quantity })));
    if (r.ok) { setApplied({ key: cartKey, code: r.data.code, cents: r.data.cents }); toast.success("Cupom aplicado"); } else { setApplied(null); toast.error(r.error); }
  });
  const belowMin = minOrderCents > 0 && cart.subtotal - discount < minOrderCents;
  const missingVariant = cart.lines.some((line) => line.variantRequired);
  const stockExceeded = cart.lines.some((line) => line.variantId && line.quantity > line.max);
  const setServiceId = (id: string) => setQuote((q) => ({ ...q, picked: id }));
  const base = `/store/${slug}`;

  if (cart.ready && cart.lines.length === 0) {
    if (stadium) return (
      <div className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-16 text-[var(--sf-text)] sm:px-6" style={{ background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--sf-accent) 12%, transparent), transparent 35%), linear-gradient(135deg, var(--sf-background), color-mix(in srgb, var(--sf-background) 85%, var(--sf-text)))" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,transparent_0_48%,color-mix(in_srgb,var(--sf-text)_10%,transparent)_48.2%,transparent_48.5%)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-lg rounded-3xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,.35)]">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--sf-accent)]">O próximo passo começa no catálogo</p>
          <h1 className="text-2xl font-semibold">Seu carrinho está vazio</h1>
          <p className="mt-2 text-sm text-[var(--sf-muted)]">Escolha uma peça para montar seu pedido.</p>
          <Link href={`${base}/catalog`} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--sf-accent)] px-6 text-sm font-bold text-[var(--sf-on-accent)]">Voltar ao catálogo</Link>
        </div>
      </div>
    );
    return <div className="mx-auto min-h-[60vh] max-w-md px-4 py-20 text-center text-sm text-neutral-500"><h1 className="sr-only">Finalizar compra</h1>Seu carrinho está vazio. <Link href={`${base}/catalog`} className="underline">Voltar ao catálogo</Link></div>;
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentOnlineConfigured) { toast.error("A loja ainda não conectou o Mercado Pago. Nenhum pedido foi criado."); return; }
    if (missingVariant) { toast.error("Escolha uma variação disponível para cada produto."); return; }
    if (stockExceeded) { toast.error("A quantidade no carrinho supera o estoque disponível."); return; }
    if (!chosen) { toast.error("Informe o CEP e escolha a forma de entrega."); return; }
    start(async () => {
      const r = await placeStorefrontOrderAction(slug, {
        customer: { name: f.name, email: f.email, phone: f.phone || undefined, document: f.document, marketingOptIn: f.marketingOptIn },
        shipping: { address: f.address, number: f.number, complement: f.complement || undefined, district: f.district, city: f.city, state: f.state, zip: f.zip, costCents: 0 },
        shippingServiceId: chosen.serviceId,
        items: cart.lines.map((l) => ({ productId: l.productId, variantId: l.variantId, packId: l.packId, quantity: l.quantity })),
        saleType: cart.lines.some((l) => l.packId) ? "WHOLESALE" : "RETAIL",
        discountCode: applied?.code,
        origem: utmGuardada(),
        idempotencyKey: `${attemptId}:${fingerprint(cart.lines.map((l) => `${l.productId}.${l.variantId}.${l.packId ?? ""}.${l.quantity}`).join("|"))}`,
        notes: payment === "card" && aceitaCartao ? "Preferência de pagamento: Cartão" : "Preferência de pagamento: Pix",
        paymentMethod: payment === "card" && aceitaCartao ? "card" : "pix",
      });
      if (!r.ok) { toast.error(r.error); return; }
      cart.clear();
      if (r.data.checkoutUrl) window.location.assign(r.data.checkoutUrl);
      else router.push(`${base}/order/${r.data.orderId}`);
    });
  };

  return (
    <div className={stadium ? "relative isolate min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-8 text-[var(--sf-text)] sm:px-6 lg:py-12" : "mx-auto max-w-6xl px-4 py-8 sm:px-6"} style={stadium ? { background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--sf-accent) 12%, transparent), transparent 35%), linear-gradient(135deg, var(--sf-background), color-mix(in srgb, var(--sf-background) 85%, var(--sf-text)))" } : undefined}>
      {stadium ? <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,transparent_0_48%,color-mix(in_srgb,var(--sf-text)_10%,transparent)_48.2%,transparent_48.5%)] [background-size:28px_28px]" /> : null}
      <div className={cn(stadium && "relative mx-auto max-w-6xl")}>
      {/* Etapas da compra (D213): o cliente vê onde está e quanto falta. */}
      <ol aria-label="Etapas da compra" className={cn("mb-6 flex flex-wrap items-center gap-2 text-xs font-medium", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>
        <li><Link href={`${base}/cart`} className={cn("inline-flex min-h-9 items-center gap-2 rounded-full border px-3", stadium ? "border-[var(--sf-border)] bg-[color-mix(in_srgb,var(--sf-text)_5%,transparent)] hover:border-[var(--sf-accent)]" : "border-neutral-200 bg-white hover:border-neutral-900")}><span className={cn("grid size-5 place-items-center rounded-full text-[10px]", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-text)]" : "bg-neutral-100")}>1</span>Carrinho</Link></li><li aria-hidden className={stadium ? "text-[var(--sf-muted)]" : "text-neutral-400"}>/</li>
        <li aria-current="step" className={cn("inline-flex min-h-9 items-center gap-2 rounded-full px-3", stadium ? "bg-[var(--sf-accent)] text-[var(--sf-on-accent)]" : "text-white")} style={stadium ? undefined : { background: "var(--sf-primary)" }}><span className={cn("grid size-5 place-items-center rounded-full text-[10px]", stadium ? "bg-black/10" : "")} style={stadium ? undefined : { background: "var(--sf-accent)", color: "var(--sf-on-accent)" }}>2</span>Seus dados e entrega</li><li aria-hidden className={stadium ? "text-[var(--sf-muted)]" : "text-neutral-400"}>/</li>
        <li className={cn("inline-flex min-h-9 items-center gap-2 rounded-full border px-3", stadium ? "border-[var(--sf-border)] bg-[color-mix(in_srgb,var(--sf-text)_5%,transparent)]" : "border-neutral-200 bg-white")}><span className={cn("grid size-5 place-items-center rounded-full text-[10px]", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-text)]" : "bg-neutral-100")}>3</span>Pagamento seguro</li>
      </ol>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className={cn("mb-2 text-[10px] font-bold uppercase tracking-[0.22em]", stadium ? "text-[var(--sf-accent)]" : "text-neutral-500")}>Sua escalação está pronta</p><h1 className={cn("text-3xl font-semibold tracking-tight sm:text-4xl", stadium && "text-[var(--sf-text)]")}>Finalizar compra</h1></div><p className={cn("hidden text-sm sm:block", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Confira os dados antes de seguir ao pagamento.</p></div>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section className={cn(stadium && "rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-4 text-[var(--sf-text)] shadow-[0_20px_50px_rgba(0,0,0,.18)] sm:p-6")}>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><span className={cn("grid size-8 place-items-center rounded-full text-sm", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-accent)]" : "bg-neutral-100")}>1</span><UserRound className="size-4 text-[var(--sf-accent)]" aria-hidden />Seus dados</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Nome completo" aria-label="Nome completo" autoComplete="name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} type="email" placeholder="E-mail" aria-label="E-mail" autoComplete="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} onBlur={() => guardar(lembrar, f.email)} />
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="WhatsApp" aria-label="WhatsApp" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="CPF ou CNPJ" aria-label="CPF ou CNPJ" inputMode="numeric" autoComplete="off" required={chosen?.kind !== "PICKUP"} value={f.document} onChange={(e) => setF({ ...f, document: e.target.value })} />
              <p className={cn("text-xs sm:col-span-2", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Usamos esse documento somente para preparar o envio. Ele fica protegido no pedido e é enviado apenas à transportadora escolhida.</p>
            </div>
          </section>
          <section className={cn(stadium && "rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-4 text-[var(--sf-text)] shadow-[0_20px_50px_rgba(0,0,0,.18)] sm:p-6")}>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><span className={cn("grid size-8 place-items-center rounded-full text-sm", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-accent)]" : "bg-neutral-100")}>2</span><Truck className="size-4 text-[var(--sf-accent)]" aria-hidden />Entrega</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="CEP" aria-label="CEP" autoComplete="postal-code" required value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value })} />
              <input className={cn(checkoutInput, "sm:col-span-2", stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Rua / avenida" aria-label="Rua ou avenida" autoComplete="address-line1" required value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
              <input className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Número" aria-label="Número" autoComplete="address-line2" required={chosen?.kind !== "PICKUP"} value={f.number} onChange={(e) => setF({ ...f, number: e.target.value })} />
              <input className={cn(checkoutInput, "sm:col-span-2", stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Complemento (opcional)" aria-label="Complemento" autoComplete="address-line2" value={f.complement} onChange={(e) => setF({ ...f, complement: e.target.value })} />
              <input className={cn(checkoutInput, "sm:col-span-2", stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Bairro" aria-label="Bairro" autoComplete="address-level3" required={chosen?.kind !== "PICKUP"} value={f.district} onChange={(e) => setF({ ...f, district: e.target.value })} />
              <input className={cn(checkoutInput, "sm:col-span-2", stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} placeholder="Cidade" aria-label="Cidade" autoComplete="address-level2" required value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
              <select className={cn(checkoutInput, stadium && "rounded-xl focus:ring-2 focus:ring-[var(--sf-accent)]/20")} aria-label="Estado (UF)" autoComplete="address-level1" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })}>{["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"].map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div className="mt-4" aria-live="polite" data-shipping-options>
              {quoting ? <p className={cn("text-sm", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Calculando o frete…</p> : null}
              {quoteError ? <p role="alert" className="text-sm text-red-600">{quoteError}</p> : null}
              {!quoting && !quoteError && zipDigits.length !== 8 ? <p className={cn("text-sm", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Digite o CEP para ver as opções de entrega.</p> : null}
              {options.length ? (
                <fieldset className="space-y-2"><legend className="mb-1 text-sm font-medium">Forma de entrega</legend>
                  {options.map((o) => (
                    <label key={o.serviceId} className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-sm", stadium && "border-[var(--sf-border)]", serviceId === o.serviceId ? stadium ? "border-[var(--sf-accent)] bg-[color-mix(in_srgb,var(--sf-accent)_16%,var(--sf-surface))] ring-1 ring-[var(--sf-accent)]" : "border-neutral-900 ring-1 ring-neutral-900" : !stadium && "border-neutral-300")}>
                      <span className="flex items-center gap-2"><input type="radio" name="shipping" value={o.serviceId} checked={serviceId === o.serviceId} onChange={() => setServiceId(o.serviceId)} /><span>{o.name}{o.days !== null ? <span className={cn("block text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>{o.kind === "PICKUP" ? "Pronto em" : "Chega em"} até {o.days} {o.days === 1 ? "dia útil" : "dias úteis"}</span> : null}</span></span>
                      <span className="font-medium tabular-nums">{o.priceCents === 0 ? "Grátis" : formatBRL(o.priceCents)}</span>
                    </label>
                  ))}
                </fieldset>
              ) : null}
              {chosen?.kind === "TABLE" ? <p className={cn("mt-2 text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Este valor e prazo seguem a regra cadastrada pela loja; não são uma cotação da transportadora.</p> : null}
              {quoteDegraded ? <p role="status" className={cn("mt-2 text-xs", stadium ? "text-[var(--sf-muted)]" : "text-amber-800")}>A transportadora não respondeu. As opções exibidas usam a regra de entrega da loja.</p> : null}
            </div>
          </section>
          <section className={cn(stadium && "rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-4 text-[var(--sf-text)] shadow-[0_20px_50px_rgba(0,0,0,.18)] sm:p-6")}>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><span className={cn("grid size-8 place-items-center rounded-full text-sm", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-accent)]" : "bg-neutral-100")}>3</span><CreditCard className="size-4 text-[var(--sf-accent)]" aria-hidden />Pagamento</h2>
            {!paymentOnlineConfigured ? <p role="status" className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">A loja ainda está configurando o pagamento online. Você pode consultar a entrega, mas nenhum pedido será enviado para cobrança até a conexão do Mercado Pago.</p> : null}
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Forma de pagamento">
              {([["pix", "Pix", "Aprovação imediata", QrCode], ...(aceitaCartao ? [["card", "Cartão de crédito", `Em até ${MAX_PARCELAS_LOJA}x no cartão`, CreditCard]] as const : [])] as const).map(([k, t, d, Icon]) => (
                <button type="button" role="radio" aria-checked={payment === k} key={k} onClick={() => setPayment(k)} className={cn("flex items-center gap-3 rounded-xl border p-4 text-left", stadium && "border-[var(--sf-border)]", payment === k ? stadium ? "border-[var(--sf-accent)] bg-[color-mix(in_srgb,var(--sf-accent)_16%,var(--sf-surface))] ring-1 ring-[var(--sf-accent)]" : "border-neutral-900 ring-1 ring-neutral-900" : !stadium && "border-neutral-300")}><Icon className={cn("size-5", stadium ? "text-[var(--sf-accent)]" : "text-neutral-500")} /><div><div className="text-sm font-medium">{t}</div><div className={cn("text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>{d}</div></div></button>
              ))}
            </div>
            {lembrete ? <label className={cn("mt-4 flex items-start gap-2 text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-600")}><input type="checkbox" className="mt-0.5" checked={lembrar} onChange={(e) => { setLembrar(e.target.checked); guardar(e.target.checked, f.email); }} /> Se eu não terminar a compra, pode me lembrar por e-mail (no máximo 2 vezes). Dá para cancelar pelo próprio e-mail.</label> : null}
            <label className={cn("mt-4 flex items-start gap-2 text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-600")}><input type="checkbox" className="mt-0.5" checked={f.marketingOptIn} onChange={(e) => setF({ ...f, marketingOptIn: e.target.checked })} /> Aceito receber novidades e promoções da {storeName} por WhatsApp. Você pode revogar quando quiser.</label>
          </section>
        </div>
        <aside className={cn("h-fit rounded-2xl border p-5 lg:sticky lg:top-24", stadium ? "border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] shadow-[0_24px_70px_rgba(0,0,0,.35)]" : "border-neutral-200")}>
          <h2 className="text-base font-semibold">Resumo do pedido</h2>
          {cart.atacadoLigado && cart.linhasBase.some((l) => l.atacadoCents) ? <BarraDoMix className="mt-3" mix={mixRelevante(cart.precificado.mix, cart.linhasBase.map((l) => l.categoryId))} /> : null}
          <AvisoGradeLivre className="mt-3" />
          <ul className="mt-4 min-h-24 space-y-3 text-sm">{cart.lines.map((l) => <li key={l.key} className="flex items-start gap-3"><ProductArt images={l.images} size="sm" className="size-12 shrink-0 rounded-lg bg-white" /><span className="min-w-0 flex-1"><span className="block truncate">{l.quantity}× {l.name}</span>{l.packId ? <span className={cn("block truncate text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-400")}>{l.label.split(" (")[0]}</span> : l.variants ? <select aria-label={`Variação de ${l.name}`} value={l.variantId ?? ""} onChange={(event) => cart.setVariant(l.key, event.target.value)} className={cn("mt-1 h-9 w-full rounded-md border px-2 text-xs", stadium ? "border-[var(--sf-border)] bg-[var(--sf-background)] text-[var(--sf-text)]" : "border-neutral-300")}><option value="">Escolha cor e tamanho</option>{l.variants.map((variant) => <option key={variant.id} value={variant.id}>{[variant.color, variant.size].filter(Boolean).join(" / ")} · {variant.available} disponível(is)</option>)}</select> : <span className={cn("block truncate text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-400")}>{l.label.split(" (")[0]}</span>}{l.variantRequired ? <span className="mt-1 block text-xs text-amber-700">Escolha uma variação disponível.</span> : null}{l.variantId && l.quantity > l.max ? <span className="mt-1 block text-xs text-red-700">Estoque disponível: {l.max}. <Link href={`${base}/cart`} className="underline">Ajustar no carrinho</Link></span> : null}</span><span className="shrink-0 tabular-nums">{formatBRL(l.unitPriceCents * l.quantity)}</span></li>)}</ul>
          <dl className={cn("mt-4 space-y-2 border-t pt-3 text-sm", stadium ? "border-[var(--sf-border)]" : "border-neutral-200")}>
            <div className={cn("flex justify-between", stadium ? "text-[var(--sf-muted)]" : "text-neutral-600")}><dt>Subtotal</dt><dd className="tabular-nums">{formatBRL(cart.subtotal)}</dd></div>
            {cart.precificado.economiaCents > 0 ? <div className="flex justify-between font-medium" data-economia><dt>Você economizou com o atacado</dt><dd className="tabular-nums">{formatBRL(cart.precificado.economiaCents)}</dd></div> : null}
            {discount > 0 ? <div className="flex justify-between text-green-700"><dt>Cupom {applied?.code}</dt><dd className="tabular-nums">− {formatBRL(discount)}</dd></div> : null}
            <div className={cn("flex justify-between", stadium ? "text-[var(--sf-muted)]" : "text-neutral-600")}><dt>Frete</dt><dd className="tabular-nums">{!chosen ? "—" : shipping === 0 ? "Grátis" : formatBRL(shipping)}</dd></div>
            <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className={cn("tabular-nums", stadium && "text-[var(--sf-accent)]")}>{formatBRL(cart.subtotal - discount + shipping)}</dd></div>
          </dl>
          <div className="mt-4 flex gap-2"><input aria-label="Cupom de desconto" placeholder="Cupom de desconto" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} className={cn("h-10 min-w-0 flex-1 rounded-lg border px-3 text-sm", stadium ? "border-[var(--sf-border)] bg-[var(--sf-background)] text-[var(--sf-text)] placeholder:text-[var(--sf-muted)]" : "border-neutral-300 text-neutral-900")} /><button type="button" onClick={applyCode} disabled={pending || codeInput.trim().length < 3} className={cn("h-10 rounded-lg border px-4 text-sm font-medium disabled:opacity-50", stadium ? "border-[var(--sf-border)] text-[var(--sf-text)] hover:border-[var(--sf-accent)]" : "border-neutral-300")}>Aplicar</button></div>
          {belowMin ? <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Pedido mínimo da loja: {formatBRL(minOrderCents)} em produtos. Faltam {formatBRL(minOrderCents - (cart.subtotal - discount))}.</p> : null}
          <SfButton type="submit" variant={stadium ? "accent" : "primary"} className="mt-5 h-12 w-full font-semibold" disabled={pending || !cart.ready || !chosen || belowMin || cart.pendencias.length > 0 || missingVariant || stockExceeded || !paymentOnlineConfigured}><Lock className="size-4" /> {pending ? "Processando…" : paymentOnlineConfigured ? "Ir para o pagamento" : "Pagamento online indisponível"}</SfButton>
          <p className={cn("mt-3 text-center text-[11px]", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>{!paymentOnlineConfigured ? "A compra será liberada quando a loja conectar o Mercado Pago." : payment === "card" && aceitaCartao ? "Você será levado ao ambiente seguro do Mercado Pago para concluir o pagamento no cartão." : "O QR Code do Pix aparece na próxima tela. O estoque fica reservado por 30 minutos."}</p>
        </aside>
      </form>
      </div>
    </div>
  );
}
