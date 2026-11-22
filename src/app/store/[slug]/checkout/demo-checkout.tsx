"use client";
import * as React from "react";
import Link from "next/link";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { useCart } from "@/components/storefront/cart-context";
import { ProductArt } from "@/components/app/product-art";
import { formatBRL } from "@/lib/money";
import { cn } from "@/lib/utils";

const input = "h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-neutral-900";

/**
 * Checkout SIMULADO das lojas de demonstração de temas. Tudo acontece só no navegador: nenhuma chamada ao servidor,
 * nenhum pedido, pagamento, gateway, webhook, estoque, e-mail ou lançamento financeiro. Aviso de demonstração sempre visível.
 */
export function DemoCheckout({ slug, themeKey, themeName }: { slug: string; themeKey: string; themeName: string }) {
  const cart = useCart();
  const stadium = themeKey === "arquibancada";
  const demoInput = cn(input, stadium && "border-[var(--sf-border)] bg-[var(--sf-background)] text-[var(--sf-text)] placeholder:text-[var(--sf-muted)] focus:border-[var(--sf-accent)]");
  const [name, setName] = React.useState(""); const [zip, setZip] = React.useState(""); const [pay, setPay] = React.useState<"pix" | "card">("pix");
  const [done, setDone] = React.useState<{ code: string; total: number; lines: { name: string; label: string; quantity: number }[] } | null>(null);
  const base = `/store/${slug}`;
  const banner = <p role="note" className="mb-6 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"><FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden /><span><b>Compra de demonstração.</b> Nada é cobrado nem enviado: não existe pedido, pagamento, estoque ou e-mail. Serve para ver como o fechamento funciona no tema {themeName}.</span></p>;
  if (!cart.ready) return <div className="mx-auto min-h-[60vh] max-w-2xl px-4 py-16 text-center text-sm text-neutral-500" aria-busy="true"><h1 className="sr-only">Finalizar compra (demonstração)</h1>Carregando…</div>;
  if (done) return (
    <div className={stadium ? "relative isolate min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-10 text-[var(--sf-text)] sm:px-6" : "mx-auto max-w-2xl px-4 py-10"} style={stadium ? { background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--sf-accent) 12%, transparent), transparent 35%), linear-gradient(135deg, var(--sf-background), color-mix(in srgb, var(--sf-background) 85%, var(--sf-text)))" } : undefined}>
      {stadium ? <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,transparent_0_48%,color-mix(in_srgb,var(--sf-text)_10%,transparent)_48.2%,transparent_48.5%)] [background-size:28px_28px]" /> : null}
      <div className={cn(stadium && "relative mx-auto max-w-2xl")}>
      {banner}
      <div className={cn("rounded-2xl border p-6 text-center", stadium ? "border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] shadow-[0_24px_70px_rgba(0,0,0,.35)]" : "border-neutral-200")}>
        <CheckCircle2 className={cn("mx-auto size-10", stadium ? "text-[var(--sf-success)]" : "text-emerald-600")} aria-hidden />
        <h1 className="mt-3 text-2xl font-semibold">Pedido de demonstração {done.code}</h1>
        <p className={cn("mt-2", stadium ? "text-[var(--sf-muted)]" : "text-neutral-600")}>É assim que o cliente vê a confirmação. Nesta loja de exemplo nada foi registrado.</p>
        <ul className={cn("mt-5 divide-y text-left text-sm", stadium ? "divide-[var(--sf-border)]" : "divide-neutral-200")}>{done.lines.map((l, i) => <li key={i} className="flex justify-between py-2"><span>{l.quantity}× {l.name} <span className={stadium ? "text-[var(--sf-muted)]" : "text-neutral-500"}>{l.label}</span></span></li>)}</ul>
        <p className={cn("mt-3 text-right text-base font-semibold tabular-nums", stadium && "text-[var(--sf-accent)]")}>Total sem frete: {formatBRL(done.total)}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href={base} className={cn("inline-flex h-11 items-center rounded-lg border px-5 text-sm font-medium", stadium ? "border-[var(--sf-border)] text-[var(--sf-text)]" : "border-neutral-300")}>Voltar à loja</Link><a href={`/temas/${themeKey}`} target="_top" className={cn("inline-flex h-11 items-center rounded-lg px-5 text-sm font-semibold", stadium ? "bg-[var(--sf-accent)] text-[var(--sf-on-accent)]" : "bg-neutral-900 text-white")}>Ver o tema {themeName}</a></div>
      </div>
      </div>
    </div>
  );
  if (cart.lines.length === 0) return stadium ? (
    <div className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-10 text-[var(--sf-text)] sm:px-6" style={{ background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--sf-accent) 12%, transparent), transparent 35%), linear-gradient(135deg, var(--sf-background), color-mix(in srgb, var(--sf-background) 85%, var(--sf-text)))" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,transparent_0_48%,color-mix(in_srgb,var(--sf-text)_10%,transparent)_48.2%,transparent_48.5%)] [background-size:28px_28px]" />
      <div className="relative mx-auto max-w-2xl">{banner}<div className="rounded-3xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,.35)]"><h1 className="text-2xl font-semibold">Seu carrinho está vazio</h1><p className="mt-2 text-sm text-[var(--sf-muted)]">Escolha uma peça para montar seu pedido.</p><Link href={`${base}/catalog`} className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--sf-accent)] px-6 text-sm font-bold text-[var(--sf-on-accent)]">Ver catálogo</Link></div></div>
    </div>
  ) : <div className="mx-auto max-w-2xl px-4 py-16 text-center">{banner}<h1 className="text-xl font-semibold">Seu carrinho está vazio</h1><Link href={`${base}/catalog`} className="mt-4 inline-flex h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white">Ver catálogo</Link></div>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setDone({ code, total: cart.subtotal, lines: cart.lines.map((l) => ({ name: l.name, label: l.label, quantity: l.quantity })) });
    cart.clear();
  };
  return (
    <div className={stadium ? "relative isolate min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-8 text-[var(--sf-text)] sm:px-6 lg:py-12" : "mx-auto max-w-5xl px-4 py-8 sm:px-6"} style={stadium ? { background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--sf-accent) 12%, transparent), transparent 35%), linear-gradient(135deg, var(--sf-background), color-mix(in srgb, var(--sf-background) 85%, var(--sf-text)))" } : undefined}>
      {stadium ? <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,transparent_0_48%,color-mix(in_srgb,var(--sf-text)_10%,transparent)_48.2%,transparent_48.5%)] [background-size:28px_28px]" /> : null}
      <div className={cn(stadium && "relative mx-auto max-w-5xl")}>
      {banner}
      {stadium ? <ol aria-label="Etapas da compra" className="mb-6 flex items-center gap-2 text-xs font-medium text-[var(--sf-muted)]"><li className="rounded-full border border-[var(--sf-border)] bg-[color-mix(in_srgb,var(--sf-text)_5%,transparent)] px-3 py-2">1 · Carrinho</li><li aria-hidden className="text-[var(--sf-muted)]">/</li><li aria-current="step" className="rounded-full bg-[var(--sf-accent)] px-3 py-2 text-[var(--sf-on-accent)]">2 · Seus dados</li><li aria-hidden className="text-[var(--sf-muted)]">/</li><li className="rounded-full border border-[var(--sf-border)] bg-[color-mix(in_srgb,var(--sf-text)_5%,transparent)] px-3 py-2">3 · Pagamento</li></ol> : null}
      <div className="mb-7"><p className={cn("mb-2 text-[10px] font-bold uppercase tracking-[0.22em]", stadium ? "text-[var(--sf-accent)]" : "text-neutral-500")}>Sua escalação está pronta</p><h1 className={cn("text-3xl font-semibold tracking-tight sm:text-4xl", stadium && "text-[var(--sf-text)]")}>Finalizar compra <span className={cn("text-base font-normal", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>(demonstração)</span></h1></div>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <section className={cn(stadium && "rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-4 text-[var(--sf-text)] shadow-[0_20px_50px_rgba(0,0,0,.18)] sm:p-6")}>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><span className={cn("grid size-8 place-items-center rounded-full text-sm", stadium ? "bg-[color-mix(in_srgb,var(--sf-text)_10%,transparent)] text-[var(--sf-accent)]" : "bg-neutral-100")}>1</span>Seus dados</h2>
            <label className="block text-sm font-medium">Nome<input className={cn(demoInput, "mt-1 rounded-xl")} value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" placeholder="Nome de exemplo" /></label>
            <label className="mt-4 block text-sm font-medium">CEP<input className={cn(demoInput, "mt-1 rounded-xl")} value={zip} onChange={(e) => setZip(e.target.value.replace(/[^\d-]/g, "").slice(0, 9))} inputMode="numeric" placeholder="00000-000" /></label>
            <p className={cn("mt-3 text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>Na loja real, o frete é cotado pelo CEP e o pagamento é conferido no Mercado Pago antes de o pedido seguir.</p>
          </section>
          <fieldset className={cn(stadium && "rounded-2xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-4 text-[var(--sf-text)] shadow-[0_20px_50px_rgba(0,0,0,.18)] sm:p-6")}><legend className="text-sm font-semibold">2. Pagamento</legend><div className="mt-2 grid grid-cols-2 gap-2">{(["pix", "card"] as const).map((p) => <label key={p} className={cn("flex min-h-11 cursor-pointer items-center justify-center rounded-xl border text-sm", stadium && "border-[var(--sf-border)]", pay === p ? stadium ? "border-[var(--sf-accent)] bg-[color-mix(in_srgb,var(--sf-accent)_16%,var(--sf-surface))] font-semibold" : "border-neutral-900 font-semibold" : !stadium && "border-neutral-300")}><input type="radio" name="pay" className="sr-only" checked={pay === p} onChange={() => setPay(p)} />{p === "pix" ? "Pix" : "Cartão"}</label>)}</div></fieldset>
        </div>
        <aside className={cn("h-fit rounded-2xl border p-5 lg:sticky lg:top-24", stadium ? "border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] shadow-[0_24px_70px_rgba(0,0,0,.35)]" : "border-neutral-200")}>
          <h2 className="text-base font-semibold">Resumo</h2>
          <ul className="mt-4 space-y-3">{cart.lines.map((l) => <li key={l.key} className="flex items-center gap-3 text-sm"><ProductArt images={l.images} size="sm" className="size-12 shrink-0 rounded-lg bg-white" /><span className="min-w-0 flex-1"><span className="block truncate">{l.name}</span><span className={cn("block truncate text-xs", stadium ? "text-[var(--sf-muted)]" : "text-neutral-500")}>{l.label} · {l.quantity}×</span></span><span className="shrink-0 tabular-nums">{formatBRL(l.unitPriceCents * l.quantity)}</span></li>)}</ul>
          <p className={cn("mt-4 flex justify-between border-t pt-3 font-semibold", stadium ? "border-[var(--sf-border)]" : "border-neutral-200")}><span>Total sem frete</span><span className={cn("tabular-nums", stadium && "text-[var(--sf-accent)]")}>{formatBRL(cart.subtotal)}</span></p>
          <button type="submit" className={cn("mt-5 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-wide transition hover:brightness-110", stadium ? "bg-[var(--sf-accent)] text-[var(--sf-on-accent)]" : "bg-neutral-900 text-white")}>Simular pedido</button>
        </aside>
      </form>
      </div>
    </div>
  );
}
