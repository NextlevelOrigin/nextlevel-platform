import Link from "next/link";
import { AlarmClock, CheckCircle2, FileSignature, HandCoins, Plus, Wallet } from "lucide-react";
import { getDb } from "@/db/client";
import { requireRole } from "@/lib/require-session";
import { PageHeader } from "@/components/app/page-header";
import { EmptyState } from "@/components/app/empty-state";
import { LinkTabs } from "@/components/app/link-tabs";
import { Kpi } from "@/components/commerce/commerce-home";
import { escopoDaAgencia, pode } from "@/lib/agencias/acesso";
import { FILTROS_CONTRATO, MODELO_ROTULO, contratosDaAgencia, type FiltroContrato } from "@/lib/agencias/contratos";
import { contratosDoMasterParaTrazer } from "@/lib/agencias/migrar-contrato-master";
import { formatBRL } from "@/lib/money";
import { TrazerDoMaster } from "./contratos-cliente";
import { TOM_SITUACAO } from "@/components/agencia/texto-contrato";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contratos" };

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const dm = (iso: string) => iso.slice(0, 10).split("-").reverse().join("/");

/** Contratos da agência (D342): mensalidades e projetos, com o que já foi pago, o que espera aceite e os trazidos do Master. */
export default async function ContratosDaAgencia({ searchParams }: { searchParams: Promise<{ filtro?: string; q?: string }> }) {
  const session = await requireRole("AGENCY");
  const db = await getDb();
  const { membro } = await escopoDaAgencia(db, session.actor);
  if (!pode.editarContrato(membro)) return <><PageHeader title="Contratos" /><EmptyState icon={FileSignature} title="Os contratos são do administrador e do financeiro" description="Fale com o administrador da agência se precisar de algo sobre um contrato." /></>;
  const sp = await searchParams;
  const filtro = (sp.filtro && sp.filtro in FILTROS_CONTRATO ? sp.filtro : "todos") as FiltroContrato;
  const q = (sp.q ?? "").slice(0, 80);
  const r = await contratosDaAgencia(db, session.actor, filtro, q);
  const doMaster = r.podeTrazerDoMaster ? await contratosDoMasterParaTrazer(db, session.actor) : [];
  const n = r.numeros;
  const href = (f: string) => `/agencia/contratos${f === "todos" ? "" : `?filtro=${f}`}${q ? `${f === "todos" ? "?" : "&"}q=${encodeURIComponent(q)}` : ""}`;
  return (
    <div className="mx-auto max-w-[1240px] space-y-5">
      <PageHeader eyebrow="Clientes" title="Contratos" description="Mensalidades e projetos com entrega. O cliente lê e aceita no portal; a cópia assinada chega por e-mail aos dois lados. Contrato aceito não muda: para mudar, faça um aditivo."
        actions={<Link href="/agencia/contratos/novo" className="ds-btn [&_svg]:size-4"><Plus className="size-4" aria-hidden /> Novo contrato</Link>} />
      <section aria-label="Números dos contratos" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi i={1} icon={AlarmClock} label="Aguardando aceite" value={String(n.aguardando)} note={n.aguardando ? "lembre o cliente pelo WhatsApp" : "nenhum pendente"} />
        <Kpi i={2} icon={CheckCircle2} label="Aceitos no mês" value={String(n.aceitosNoMes)} note="assinados pelo portal" />
        <Kpi i={3} icon={HandCoins} label="Projetos no mês" value={formatBRL(n.projetosNoMesCents)} note="valor dos projetos enviados" />
        <Kpi i={4} icon={Wallet} label="A receber" value={formatBRL(n.aReceberCents)} note="parcelas em aberto dos contratos" />
      </section>
      {doMaster.length ? (
        <section className="ds-card ds-enter p-5 sm:p-6" aria-labelledby="do-master" style={stagger(1)}>
          <h2 id="do-master" className="text-base font-semibold">Contratos de serviço no Master</h2>
          <p className="mb-3 mt-1 text-sm text-muted-foreground">Contratos aceitos no painel da loja que ainda não vieram para cá. Trazer não muda nada para o cliente: o texto, a impressão digital e a prova do aceite continuam os mesmos. No Master, o contrato fica marcado como transferido.</p>
          <ul className="divide-y divide-border">{doMaster.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
              <span className="min-w-0 flex-1 basis-64"><b className="block">{c.loja}</b><span className="text-xs text-muted-foreground">{c.numero} · {c.cliente} · aceito{c.aceitoEm ? ` em ${dm(c.aceitoEm)}` : ""}</span></span>
              <span className="font-semibold tabular-nums">{formatBRL(c.valorCents)}</span>
              <TrazerDoMaster id={c.id} loja={c.loja} />
            </li>
          ))}</ul>
        </section>
      ) : null}
      <LinkTabs label="Filtrar contratos" active={filtro} items={Object.entries(FILTROS_CONTRATO).map(([k, l]) => ({ key: k, label: l, href: href(k) }))} />
      <form className="flex max-w-md gap-2" action="/agencia/contratos" role="search">
        {filtro !== "todos" ? <input type="hidden" name="filtro" value={filtro} /> : null}
        <label className="sr-only" htmlFor="busca-contrato">Buscar contrato</label>
        <input id="busca-contrato" name="q" defaultValue={q} placeholder="Cliente ou número" className="min-h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm" />
        <button className="ds-btn ds-btn--secondary">Buscar</button>
      </form>
      <section className="ds-card ds-enter ds-card--flush" aria-label="Lista de contratos" style={stagger(2)}>
        {r.lista.length ? (
          <ul className="divide-y divide-border">{r.lista.map((c) => {
            const pct = c.totalCents ? Math.round((c.pagoCents / c.totalCents) * 100) : 0;
            return (
              <li key={c.id}>
                <Link href={`/agencia/contratos/${c.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 text-sm hover:bg-surface-muted/60 focus-visible:bg-surface-muted/60">
                  <span className="min-w-0 flex-1 basis-64">
                    <b className="block">{c.cliente}</b>
                    <span className="text-xs text-muted-foreground">{c.numero} · {MODELO_ROTULO[c.modelo]}{c.aditivo ? " · aditivo" : ""}{c.origem === "MASTER" ? " · trazido do Master" : ""} · enviado em {dm(c.enviadoEm)}</span>
                  </span>
                  {c.totalCents ? (
                    <span className="w-full sm:w-44">
                      <span className="flex justify-between text-xs"><span className="tabular-nums font-semibold">{formatBRL(c.pagoCents)}</span><span className="text-muted-foreground">de {formatBRL(c.totalCents)}</span></span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface-muted" aria-hidden><span className="block h-full rounded-full bg-success" style={{ width: `${pct}%` }} /></span>
                      <span className="sr-only">{pct}% pago</span>
                    </span>
                  ) : <span className="text-xs text-muted-foreground sm:w-44">mensalidade</span>}
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${TOM_SITUACAO[c.situacao.tom]}`}>{c.situacao.rotulo}</span>
                </Link>
              </li>
            );
          })}</ul>
        ) : <div className="p-5"><EmptyState icon={FileSignature} title={filtro === "todos" && !q ? "Nenhum contrato ainda" : "Nada por aqui"} description={filtro === "todos" && !q ? "Comece pelo \"Novo contrato\": escolha o cliente e o serviço, confira a prévia e envie." : "Mude o filtro ou a busca."} /></div>}
      </section>

      {/* Próximos lançamentos (visual para apresentação) */}
      <section className="ds-card ds-enter p-5 sm:p-6" style={stagger(3)} aria-labelledby="contr-lancamentos">
        <div className="flex items-center gap-2 mb-1">
          <span aria-hidden className="size-1.5 rounded-full bg-[var(--ds-link)]" />
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--ds-link)]">Próximos lançamentos</p>
        </div>
        <h2 id="contr-lancamentos" className="text-base font-semibold tracking-[-.01em]">O que está chegando</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Funcionalidades em desenvolvimento. Seja um dos primeiros a testar.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-xl border-2 border-dashed border-[var(--ds-link)]/20 bg-[var(--ds-link)]/[0.02] p-4 transition-colors hover:border-[var(--ds-link)]/40 hover:bg-[var(--ds-link)]/[0.04]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ds-link)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--ds-link)]">🔜 Dez/2026</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Assinatura digital</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">O cliente lê e aceita no portal: nome, e-mail, IP e hash do aceite ficam registrados como prova.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-[var(--ds-link)]/5 py-1.5 text-xs font-medium text-[var(--ds-link)]/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-amber-200/30 bg-amber-50/[0.03] p-4 transition-colors hover:border-amber-200/60 hover:bg-amber-50/[0.06]">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-[11px] font-semibold">📅 Jan/2027</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Editor de modelos</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Seções arrastáveis, campos variáveis (valor, vencimento, pacote) e prévia em tempo real antes de enviar.</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button disabled className="flex-1 rounded-lg bg-amber-50/5 py-1.5 text-xs font-medium text-amber-700/40 cursor-not-allowed transition-colors">Em breve</button>
              <span className="shrink-0 text-[10px] text-muted-foreground/50">Beta</span>
            </div>
          </div>
          <div className="group rounded-xl border-2 border-dashed border-slate-200/30 bg-slate-50/[0.03] p-4 transition-colors hover:border-slate-200/60 hover:bg-slate-50/[0.06]">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 text-[11px] font-semibold">🗓️ Fev/2027</span>
            <div className="mt-3">
              <h3 className="text-sm font-semibold tracking-[-0.01em]">Renovação automática</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Aviso 30 dias antes do fim do contrato. Novo contrato gerado com os mesmos termos (ou com ajuste de valor).</p>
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
