import Link from "next/link";
import { AlarmClock, CalendarCheck, Handshake, Percent, Wallet } from "lucide-react";
import { getDb } from "@/db/client";
import { requireRole } from "@/lib/require-session";
import { PageHeader } from "@/components/app/page-header";
import { EmptyState } from "@/components/app/empty-state";
import { Kpi } from "@/components/commerce/commerce-home";
import { escopoDaAgencia, pode } from "@/lib/agencias/acesso";
import { ETAPA_COMERCIAL_ROTULO, ORIGEM_ROTULO, listarOportunidades, resumoDoFunil, type OportunidadeNaLista } from "@/lib/agencias/comercial";
import { hojeEmSaoPaulo } from "@/lib/agencias/clientes";
import { listarEquipe } from "@/lib/agencias/agencias";
import { formatBRL } from "@/lib/money";
import { OPORTUNIDADE_ETAPAS } from "@/db/schema";
import { NovaOportunidade } from "./comercial-cliente";
import { ConfigurarCaptacao } from "./captacao-cliente";
import { CAPTACAO_PADRAO, urlDaCaptacao } from "@/lib/agencias/captacao";
import { ROTULO_CANAL, type Canal } from "@/lib/trafego/canal";

export const dynamic = "force-dynamic";
export const metadata = { title: "Comercial" };

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const ddmm = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
function Cartao({ o }: { o: OportunidadeNaLista }) {
  return (
    <Link href={`/agencia/comercial/${o.id}`} className={`ds-card ds-lift block !p-3.5 text-sm ${o.atrasada ? "border-danger/50" : ""}`}>
      <b className="block font-semibold leading-snug">{o.empresa}</b>
      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{[o.segmento, o.canal ? ROTULO_CANAL[o.canal as Canal] ?? ORIGEM_ROTULO[o.origem] : ORIGEM_ROTULO[o.origem]].filter(Boolean).join(" · ")}</span>
      {o.canal && !o.ultimoContatoEm && o.etapa === "PROSPECCAO" ? <span className="mt-1.5 inline-block rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-[var(--ds-link)]">Novo pelo site</span> : null}
      {o.valorPropostoCents ? <span className="mt-1.5 block text-xs font-semibold tabular-nums">{formatBRL(o.valorPropostoCents)}/mês</span> : null}
      <span className={`mt-1.5 block text-xs ${o.atrasada ? "font-semibold text-danger" : o.hoje ? "font-semibold text-warning" : "text-muted-foreground"}`}>{o.proximaAtividade || o.proximaAtividadeEm ? `${o.proximaAtividade ?? "Próxima atividade"}${o.proximaAtividadeEm ? ` · ${o.atrasada ? "atrasada " : o.hoje ? "hoje " : ""}${ddmm(o.proximaAtividadeEm)}` : ""}` : "sem próxima atividade"}</span>
      <span className="mt-1 block truncate text-xs text-muted-foreground">{o.responsavelNome ? `com ${o.responsavelNome.split(" ")[0]}` : "sem responsável"}</span>
    </Link>
  );
}

/** Comercial da agência (D317): o funil do briefing, da prospecção ao contrato fechado. */
export default async function Comercial() {
  const session = await requireRole("AGENCY");
  const db = await getDb();
  const { membro, agencia } = await escopoDaAgencia(db, session.actor);
  if (!pode.editarClientes(membro)) return <><PageHeader title="Comercial" /><EmptyState icon={Handshake} title="O comercial é do administrador, do gestor e do atendimento" description="Fale com o administrador da agência se precisar acompanhar as negociações." /></>;
  const hoje = hojeEmSaoPaulo();
  const [lista, equipe] = await Promise.all([listarOportunidades(db, session.actor, hoje), listarEquipe(db, session.actor)]);
  const r = resumoDoFunil(lista, hoje);
  const colunas = OPORTUNIDADE_ETAPAS.filter((e) => e !== "PERDIDO");
  const perdidas = lista.filter((o) => o.etapa === "PERDIDO");
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <PageHeader eyebrow="Novos clientes" title="Comercial" description="Cada empresa em negociação, da prospecção ao contrato. Fechou: &quot;Virar cliente&quot; leva para a carteira com o onboarding." actions={<span className="flex flex-wrap gap-2">{pode.verValores(membro) ? <Link href="/agencia/comercial/executivos" className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-semibold">Executivos de venda</Link> : null}<NovaOportunidade equipe={equipe.filter((p) => !p.desligadoEm).map((p) => ({ id: p.userId, nome: p.nome }))} /></span>} />
      <section aria-label="Números do funil" className="ds-enter grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" style={stagger(1)}>
        <Kpi i={1} icon={Handshake} label="Em negociação" value={String(r.abertas)} note={r.semProxima ? `${r.semProxima} sem próxima atividade` : "todas com próxima atividade"} />
        <Kpi i={2} icon={Wallet} label="Valor em negociação" value={formatBRL(r.valorEmNegociacaoCents)} note="por mês, somando as propostas" />
        <Kpi i={3} icon={AlarmClock} label="Para hoje e atrasadas" value={`${r.hoje} · ${r.atrasadas}`} note="próximas atividades" />
        <Kpi i={4} icon={r.conversao === null ? CalendarCheck : Percent} label="Fechadas no mês" value={String(r.fechadasNoMes)} note={r.conversao === null ? "nenhuma decisão no mês ainda" : `conversão de ${r.conversao}% (${r.perdidasNoMes} perdida${r.perdidasNoMes === 1 ? "" : "s"})`} />
      </section>
      {lista.length ? (
        <section aria-label="Funil por etapa" className="ds-enter max-w-full overflow-x-auto pb-2" style={stagger(2)}>
          <div className="grid auto-cols-[minmax(220px,1fr)] grid-flow-col gap-3">
            {colunas.map((e) => { const col = lista.filter((o) => o.etapa === e); return (
              <div key={e} className="min-w-0 rounded-2xl bg-surface-muted/60 p-2.5">
                <h2 className="mb-2 flex items-center justify-between px-1 text-sm font-semibold"><span>{ETAPA_COMERCIAL_ROTULO[e]}</span><span className="rounded-full bg-surface px-2 py-0.5 text-xs tabular-nums">{col.length}</span></h2>
                <div className="space-y-2">{col.map((o) => <Cartao key={o.id} o={o} />)}</div>
              </div>
            ); })}
          </div>
        </section>
      ) : <EmptyState icon={Handshake} title="Nenhuma negociação ainda" description="Cadastre a primeira oportunidade: a empresa, o que ela quer e a próxima atividade." />}
      <details className="ds-card ds-enter !p-4" open={!agencia.captacao?.ligada && !lista.length} style={stagger(3)}>
        <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">Página de captação {agencia.captacao?.ligada ? <span className="ml-1 rounded-full bg-success-soft px-2 py-0.5 text-xs text-success">no ar</span> : <span className="ml-1 rounded-full bg-surface-muted px-2 py-0.5 text-xs text-muted-foreground">desligada</span>}</summary>
        <p className="mb-3 text-sm text-muted-foreground">Formulário de orçamento com o nome da agência. Cada pedido entra aqui como negociação nova, com a origem (anúncio, Instagram, busca, site) e aviso por e-mail.</p>
        <ConfigurarCaptacao inicial={agencia.captacao ?? CAPTACAO_PADRAO} url={urlDaCaptacao(agencia.slug)} />
      </details>
      {perdidas.length ? <details className="ds-card ds-enter !p-4" style={stagger(4)}><summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">Perdidas ({perdidas.length})</summary><ul className="mt-2 divide-y divide-border text-sm">{perdidas.map((o) => <li key={o.id}><Link href={`/agencia/comercial/${o.id}`} className="flex min-h-11 items-center justify-between gap-2"><span>{o.empresa}</span><span className="text-xs text-muted-foreground">{o.motivoPerda}</span></Link></li>)}</ul></details> : null}

      {/* Próximos lançamentos (visual para apresentação) */}
      <section className="ds-card ds-enter p-5 sm:p-6" style={stagger(5)} aria-labelledby="com-lancamentos">
        <div className="flex items-center gap-2 mb-1">
          <span aria-hidden className="size-1.5 rounded-full bg-[var(--ds-link)]" />
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--ds-link)]">Próximos lançamentos</p>
        </div>
        <h2 id="com-lancamentos" className="text-base font-semibold tracking-[-.01em]">O que está chegando</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Funcionalidades em desenvolvimento. Seja um dos primeiros a testar.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-xl border-2 border-dashed border-[var(--ds-link)]/20 bg-[var(--ds-link)]/[0.02] p-4 transition-colors hover:border-[var(--ds-link)]/40 hover:bg-[var(--ds-link)]/[0.04]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ds-link)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--ds-link)]">🔜 Dez/2026</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Follow-up automático</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Lembretes por WhatsApp e e-mail quando uma atividade comercial vencer. O lead nunca esfria.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-[var(--ds-link)]/5 py-1.5 text-xs font-medium text-[var(--ds-link)]/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-amber-200/30 bg-amber-50/[0.03] p-4 transition-colors hover:border-amber-200/60 hover:bg-amber-50/[0.06]">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-[11px] font-semibold">📅 Jan/2027</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Pontuação de leads</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Prioridade automática por origem, segmento e valor estimado. Os leads mais quentes sobem no funil.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-amber-50/5 py-1.5 text-xs font-medium text-amber-700/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-slate-200/30 bg-slate-50/[0.03] p-4 transition-colors hover:border-slate-200/60 hover:bg-slate-50/[0.06]">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 text-[11px] font-semibold">🗓️ Fev/2027</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Relatório de conversão</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Taxa de conversão por etapa do funil, por executivo e por mês. Compare períodos e identifique gargalos.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-slate-50/5 py-1.5 text-xs font-medium text-slate-600/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
