import { AlarmClock, CheckCircle2, HandCoins, Wallet } from "lucide-react";
import { getDb } from "@/db/client";
import { requireRole } from "@/lib/require-session";
import { PageHeader } from "@/components/app/page-header";
import { EmptyState } from "@/components/app/empty-state";
import { Kpi } from "@/components/commerce/commerce-home";
import { escopoDaAgencia, pode } from "@/lib/agencias/acesso";
import { financeiroDaAgencia } from "@/lib/agencias/cobranca";
import { listarClientes } from "@/lib/agencias/clientes";
import { mesRotulo, mesValido } from "@/lib/agencias/fluxo";
import { formatBRL } from "@/lib/money";
import { resultadoDoMes, CATEGORIA_ROTULO } from "@/lib/agencias/despesas";
import { AcoesDaDespesa, CopiarRecorrentes, NovaDespesa } from "./despesas-cliente";
import { TrendingUp } from "lucide-react";
import { AcoesDaCobranca, ConferirPagamentos, ContaMercadoPago, GerarCobrancas, NovaAvulsa } from "./financeiro-cliente";

export const dynamic = "force-dynamic";
export const metadata = { title: "Financeiro" };

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const dm = (iso: string) => iso.split("-").reverse().join("/");
const TOM = { ABERTA: "bg-accent-soft text-[var(--ds-link)]", ATRASADA: "bg-danger-soft text-danger", PAGA: "bg-success-soft text-success", CANCELADA: "bg-surface-muted text-muted-foreground" } as const;
const ROTULO = { ABERTA: "Em aberto", ATRASADA: "Atrasada", PAGA: "Paga", CANCELADA: "Cancelada" } as const;

/** Financeiro da agência (D318): cobranças do mês pelo contrato, pagas direto na conta Mercado Pago da agência. */
export default async function Financeiro({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const session = await requireRole("AGENCY");
  const db = await getDb();
  const { membro } = await escopoDaAgencia(db, session.actor);
  if (!pode.editarContrato(membro)) return <><PageHeader title="Financeiro" /><EmptyState icon={Wallet} title="O financeiro é do administrador e do financeiro" description="Fale com o administrador da agência se precisar de algo sobre cobranças." /></>;
  const sp = await searchParams;
  const [f, clientes] = await Promise.all([financeiroDaAgencia(db, session.actor, sp.mes && mesValido(sp.mes) ? sp.mes : undefined), listarClientes(db, session.actor, { situacao: "ATIVO" })]);
  const n = f.numeros;
  const r = await resultadoDoMes(db, session.actor, f.mes);
  return (
    <div className="mx-auto max-w-[1240px] space-y-5">
      <PageHeader eyebrow="Cobrança" title={`Financeiro de ${mesRotulo(f.mes)}`} description="As mensalidades saem do contrato de cada cliente. O cliente paga por Pix ou cartão direto na conta Mercado Pago da agência; a baixa é conferida no Mercado Pago."
        actions={<div className="flex flex-wrap items-start gap-2"><GerarCobrancas mes={f.mes} /><NovaAvulsa clientes={clientes.map((c) => ({ id: c.id, nome: c.nome }))} /></div>} />
      <div className="ds-card ds-enter p-5 sm:p-6" style={stagger(1)}><ContaMercadoPago conectada={f.conectada} conta={f.conta} teste={f.teste} pode={f.podeConectar} /></div>
      <section aria-label="Números do mês" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi i={1} icon={HandCoins} label="Previsto no mês" value={formatBRL(n.previstoCents)} note="mensalidades e avulsas" />
        <Kpi i={2} icon={CheckCircle2} label="Recebido" value={formatBRL(n.recebidoCents)} note={n.previstoCents ? `${Math.round((n.recebidoCents / n.previstoCents) * 100)}% do previsto` : "nada previsto ainda"} />
        <Kpi i={3} icon={Wallet} label="Em aberto" value={formatBRL(n.emAbertoCents)} note="no mês" />
        <Kpi i={4} icon={AlarmClock} label="Em atraso" value={formatBRL(n.atrasadoCents)} note={`${n.inadimplentes} cliente${n.inadimplentes === 1 ? "" : "s"} em atraso`} />
      </section>
      {f.lembrar.length ? (
        <section className="ds-card ds-enter p-5 sm:p-6" aria-labelledby="fin-lem" style={stagger(2)}>
          <h2 id="fin-lem" className="mb-1 text-base font-semibold">Lembrar hoje</h2>
          <p className="mb-3 text-xs text-muted-foreground">Régua de cobrança: 3 dias antes, no dia e 1, 5 e 10 dias depois do vencimento. A mensagem já vem pronta; revise e envie.</p>
          <ul className="divide-y divide-border">{f.lembrar.map((x) => <li key={x.id} className="flex flex-wrap items-center gap-3 py-2.5 text-sm"><span className="min-w-0 flex-1"><b className="block">{x.cliente}</b><span className="text-xs text-muted-foreground">{x.lembrete} · {formatBRL(x.valorCents)} · vence {dm(x.vencimento)}</span></span><AcoesDaCobranca id={x.id} aberta temLink={!!x.checkoutUrl} link={x.checkoutUrl} mensagem={x.mensagem} whatsapp={x.whatsappDigitos} conectada={f.conectada} compacto /></li>)}</ul>
        </section>
      ) : null}
      <section className="ds-card ds-enter ds-card--flush" aria-labelledby="fin-lista" style={stagger(3)}>
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5"><h2 id="fin-lista" className="text-base font-semibold">Cobranças</h2>{f.conectada ? <ConferirPagamentos /> : null}</div>
        {f.lista.length ? (
          <ul className="mt-3 divide-y divide-border">
            {f.lista.map((x) => (
              <li key={x.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 text-sm">
                <span className="min-w-0 flex-1 basis-60"><b className="block">{x.cliente}</b><span className="text-xs text-muted-foreground">{x.descricao} · vence {dm(x.vencimento)}{x.pagoComo === "MANUAL" && x.observacao ? ` · ${x.observacao}` : ""}</span></span>
                <span className="font-semibold tabular-nums">{formatBRL(x.valorCents)}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${TOM[x.mostrada]}`}>{ROTULO[x.mostrada]}</span>
                {x.situacao === "ABERTA" ? <AcoesDaCobranca id={x.id} aberta temLink={!!x.checkoutUrl} link={x.checkoutUrl} mensagem={x.mensagem} whatsapp={x.whatsappDigitos} conectada={f.conectada} /> : null}
              </li>
            ))}
          </ul>
        ) : <div className="p-5"><EmptyState icon={HandCoins} title="Nenhuma cobrança neste mês" description="Use &quot;Gerar cobranças do mês&quot;: sai uma mensalidade para cada cliente ativo com valor e vencimento no contrato." /></div>}
      </section>

      <section aria-labelledby="fin-res" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2"><h2 id="fin-res" className="text-base font-semibold">Despesas e resultado do mês</h2><div className="flex flex-wrap items-start gap-2"><CopiarRecorrentes mes={f.mes} /><NovaDespesa mes={f.mes} clientes={clientes.map((c) => ({ id: c.id, nome: c.nome }))} /></div></div>
        <p className="text-xs text-muted-foreground">O investimento em mídia que o cliente paga direto à Meta ou ao Google não entra aqui: não é receita nem custo da agência.</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <Kpi i={1} icon={HandCoins} label="Faturado no mês" value={formatBRL(r.faturadoCents)} note={`${formatBRL(r.recebidoCents)} recebidos`} />
          <Kpi i={2} icon={Wallet} label="Despesas do mês" value={formatBRL(r.despesasCents)} note={`${formatBRL(r.despesasPagasCents)} pagas`} />
          <Kpi i={3} icon={TrendingUp} label="Resultado estimado" value={formatBRL(r.resultadoCents)} note="faturado menos despesas" />
          <Kpi i={4} icon={CheckCircle2} label="Margem" value={r.margemPct === null ? "—" : `${r.margemPct}%`} note={r.porCategoria.map((c) => `${CATEGORIA_ROTULO[c.categoria]} ${formatBRL(c.valorCents)}`).join(" · ") || "sem despesas lançadas"} />
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="ds-card ds-enter ds-card--flush" aria-labelledby="fin-desp" style={stagger(4)}>
            <h3 id="fin-desp" className="px-5 pt-5 text-sm font-semibold">Despesas lançadas</h3>
            {r.despesas.length ? <ul className="mt-2 divide-y divide-border">{r.despesas.map((d) => <li key={d.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-2.5 text-sm"><span className="min-w-0 flex-1 basis-48"><span className="block font-medium">{d.descricao}{d.recorrente ? <span className="ml-1.5 rounded-full bg-surface-muted px-2 py-0.5 text-[11px]">todo mês</span> : null}</span><span className="text-xs text-muted-foreground">{CATEGORIA_ROTULO[d.categoria]}{d.clienteNome ? ` · ${d.clienteNome}` : " · geral"}{d.favorecido ? ` · ${d.favorecido}` : ""}</span></span><b className="tabular-nums">{formatBRL(d.valorCents)}</b><AcoesDaDespesa id={d.id} pago={d.pago} /></li>)}</ul> : <EmptyState icon={Wallet} title="Nenhuma despesa neste mês" description="Lance custos fixos, freelancers e ferramentas em Despesas." />}
          </section>
          <section className="ds-card ds-enter ds-card--flush" aria-labelledby="fin-marg" style={stagger(5)}>
            <h3 id="fin-marg" className="px-5 pt-5 text-sm font-semibold">Margem por cliente</h3>
            <p className="px-5 text-xs text-muted-foreground">O que o cliente paga no mês menos os custos lançados para ele (custos gerais não são divididos).</p>
            {r.porCliente.length ? <ul className="mt-2 divide-y divide-border">{r.porCliente.map((c) => <li key={c.clienteId} className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-sm"><span className="min-w-0 flex-1">{c.nome}<span className="block text-xs text-muted-foreground">{formatBRL(c.receitaCents)} − {formatBRL(c.custoCents)}</span></span><b className={`tabular-nums ${c.margemPct !== null && c.margemPct < 0 ? "text-danger" : c.margemPct !== null && c.margemPct < 30 ? "text-warning" : "text-success"}`}>{c.margemPct === null ? "—" : `${c.margemPct}%`}</b></li>)}</ul> : <EmptyState icon={Wallet} title="Nenhum dado de margem" description="Cadastre despesas atribuídas a clientes para ver a margem." />}
          </section>
        </div>
      </section>

      {/* Próximos lançamentos (visual para apresentação) */}
      <section className="ds-card ds-enter p-5 sm:p-6" style={stagger(7)} aria-labelledby="fin-lancamentos">
        <div className="flex items-center gap-2 mb-1">
          <span aria-hidden className="size-1.5 rounded-full bg-[var(--ds-link)]" />
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--ds-link)]">Próximos lançamentos</p>
        </div>
        <h2 id="fin-lancamentos" className="text-base font-semibold tracking-[-.01em]">O que está chegando</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Funcionalidades em desenvolvimento. Seja um dos primeiros a testar.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-xl border-2 border-dashed border-[var(--ds-link)]/20 bg-[var(--ds-link)]/[0.02] p-4 transition-colors hover:border-[var(--ds-link)]/40 hover:bg-[var(--ds-link)]/[0.04]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ds-link)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--ds-link)]">🔜 Dez/2026</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Cobrança automática</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Mensagem de WhatsApp pronta 3 dias antes do vencimento, no dia e 3 dias depois. O cliente recebe o link de pagamento.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-[var(--ds-link)]/5 py-1.5 text-xs font-medium text-[var(--ds-link)]/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-[var(--ds-link)]/20 bg-[var(--ds-link)]/[0.02] p-4 transition-colors hover:border-[var(--ds-link)]/40 hover:bg-[var(--ds-link)]/[0.04]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ds-link)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--ds-link)]">🔜 Dez/2026</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Conciliação automática</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Pagamentos confirmados pelo Mercado Pago atualizam a fatura sozinhos. Chega de conferir extrato manualmente.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-[var(--ds-link)]/5 py-1.5 text-xs font-medium text-[var(--ds-link)]/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-amber-200/30 bg-amber-50/[0.03] p-4 transition-colors hover:border-amber-200/60 hover:bg-amber-50/[0.06]">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-[11px] font-semibold">📅 Jan/2027</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">DRE mensal</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Demonstrativo de resultado: receita, custos, despesas, margem bruta, margem líquida. Pronto para o contador.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-amber-50/5 py-1.5 text-xs font-medium text-amber-700/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
