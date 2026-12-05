"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Send, Sparkles, CheckCircle2, Lock } from "lucide-react";
import { criarPecaAction, transferirPecaAction } from "@/app/actions/agencias";

type ClienteOpcao = { id: string; nome: string };
type MembroOpcao = { userId: string; nome: string; funcao: string };
type TipoOpcao = { chave: string; rotulo: string };

export function DespachoRapidoCard({
  clientes,
  membros,
  tipos,
  entregaNome = "Demanda",
}: {
  clientes: ClienteOpcao[];
  membros: MembroOpcao[];
  tipos: TipoOpcao[];
  entregaNome?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [clienteId, setClienteId] = useState(clientes[0]?.id ?? "");
  const [tipo, setTipo] = useState(tipos[0]?.chave ?? "VIDEO");
  const [titulo, setTitulo] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [responsavelId, setResponsavelId] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);

  if (!clientes.length) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setSucesso(null);
    if (!titulo.trim()) {
      setErro(`Informe o título da ${entregaNome.toLowerCase()}.`);
      return;
    }
    startTransition(async () => {
      try {
        const res = await criarPecaAction({
          clienteId,
          tipo: tipo as never,
          titulo: titulo.trim(),
          objetivo: objetivo.trim() || null,
        });
        if (!res.ok) {
          setErro(res.error);
          return;
        }
        if (responsavelId && res.data?.id) {
          await transferirPecaAction(res.data.id, responsavelId);
        }
        setTitulo("");
        setObjetivo("");
        setSucesso(`${entregaNome} encaminhada para a equipe em tempo real.`);
        router.refresh();
      } catch (err) {
        setErro(err instanceof Error ? err.message : "Não foi possível encaminhar a demanda.");
      }
    });
  }

  return (
    <section className="ds-card ds-enter p-5 sm:p-6" aria-labelledby="ag-despacho">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--ds-link)]">
            Comando do Dono · Despacho Rápido
          </p>
          <h2 id="ag-despacho" className="mt-1 text-base font-semibold tracking-[-.01em]">
            Encaminhar {entregaNome.toLowerCase()} para a equipe
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-line)] bg-[var(--glass-fn)] px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
          <Sparkles className="size-3 text-[var(--ds-link)]" aria-hidden />
          Vai direto para a fila ao vivo
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <label htmlFor="desp-cliente" className="mb-1 block text-xs font-medium text-muted-foreground">
            Cliente
          </label>
          <select
            id="desp-cliente"
            value={clienteId}
            onChange={(e) => setClienteId(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-[var(--ds-link)]"
          >
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="desp-tipo" className="mb-1 block text-xs font-medium text-muted-foreground">
            Formato
          </label>
          <select
            id="desp-tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-[var(--ds-link)]"
          >
            {tipos.map((t) => (
              <option key={t.chave} value={t.chave}>
                {t.rotulo}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="desp-titulo" className="mb-1 block text-xs font-medium text-muted-foreground">
            Título da demanda
          </label>
          <input
            id="desp-titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Reels Bastidores + CTA Oferta"
            className="h-10 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-[var(--ds-link)]"
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="desp-resp" className="mb-1 block text-xs font-medium text-muted-foreground">
            Encaminhar para
          </label>
          <select
            id="desp-resp"
            value={responsavelId}
            onChange={(e) => setResponsavelId(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-[var(--ds-link)]"
          >
            <option value="">Automático (por departamento)</option>
            {membros.map((m) => (
              <option key={m.userId} value={m.userId}>
                {m.nome} · {m.funcao}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-9">
          <input
            type="text"
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
            placeholder="Briefing rápido ou observação para a equipe (opcional)"
            aria-label="Briefing rápido"
            className="h-10 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-[var(--ds-link)]"
          />
        </div>

        <div className="sm:col-span-3 flex items-center justify-end">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[var(--ds-link)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Send className="size-4" aria-hidden />
            {pending ? "Encaminhando…" : "Encaminhar agora"}
          </button>
        </div>
      </form>

      {erro ? (
        <p role="alert" className="mt-3 text-xs font-medium text-danger">
          {erro}
        </p>
      ) : null}
      {sucesso ? (
        <p role="status" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-success">
          <CheckCircle2 className="size-3.5" aria-hidden />
          {sucesso}
        </p>
      ) : null}
    </section>
  );
}

/**
 * Botão enigmático de acesso ao Portal do Origin (indisponível neste plano, sem link).
 */
export function BotaoOriginEnigmatico() {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="relative inline-flex flex-col items-end">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-disabled="true"
        title="Portal Origin — indisponível neste plano"
        className="group inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-violet-500/30 bg-gradient-to-r from-slate-950/90 via-violet-950/80 to-slate-950/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-violet-200/80 shadow-sm backdrop-blur-md transition-all hover:border-violet-400/50 hover:text-violet-100"
      >
        <span className="relative flex size-2 items-center justify-center">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-violet-400/40" />
          <span className="relative inline-flex size-1.5 rounded-full bg-violet-400/80" />
        </span>
        <span className="font-semibold tracking-[.12em] uppercase text-[10px]">Origin</span>
        <Lock className="size-3 text-violet-300/70" aria-hidden />
      </button>
      {aberto ? (
        <div
          role="status"
          className="mt-2 w-64 rounded-xl border border-violet-500/30 bg-slate-950/95 p-3 text-xs text-violet-100/90 shadow-xl backdrop-blur-md"
        >
          <p className="font-semibold text-violet-200">Portal Origin · Acesso restrito</p>
          <p className="mt-1 text-[11px] leading-relaxed text-violet-200/70">
            Núcleo autônomo de criação e orquestração indisponível no plano atual da agência.
          </p>
        </div>
      ) : null}
    </div>
  );
}
