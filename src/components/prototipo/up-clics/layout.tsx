"use client";

import { useState } from "react";
import { LayoutDashboard, Users, HandCoins, UserCircle, Lock } from "lucide-react";
import { DEPARTAMENTO_COR, DEPARTAMENTO_LABEL } from "@/lib/prototipo/up-clics/dados";

type Visao = "dono" | "equipe" | "financeiro" | "portal";

interface VisaoOpcao {
  chave: Visao;
  label: string;
  icone: React.ElementType;
  cor: string;
}

const VISOES: VisaoOpcao[] = [
  { chave: "dono", label: "Cockpit do Dono", icone: LayoutDashboard, cor: "bg-violet-500/10 text-violet-600 border-violet-500/20" },
  { chave: "equipe", label: "Cockpit da Equipe", icone: Users, cor: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  { chave: "financeiro", label: "Financeiro Avançado", icone: HandCoins, cor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  { chave: "portal", label: "Portal do Cliente", icone: UserCircle, cor: "bg-orange-500/10 text-orange-600 border-orange-500/20" },
];

export function SeletorVisao({ visaoAtual, setVisaoAtual }: { visaoAtual: Visao; setVisaoAtual: (v: Visao) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {VISOES.map((v) => {
        const ativo = visaoAtual === v.chave;
        return (
          <button
            key={v.chave}
            onClick={() => setVisaoAtual(v.chave)}
            aria-pressed={ativo}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
              ativo
                ? "border-[var(--ds-link)] bg-[var(--ds-link)]/10 text-[var(--ds-link)] shadow-sm"
                : "border-border bg-surface text-muted-foreground hover:border-[var(--ds-link)]/50"
            }`}
          >
            <v.icone className={`size-4 ${ativo ? "text-[var(--ds-link)]" : "text-muted-foreground"}`} aria-hidden />
            {v.label}
          </button>
        );
      })}
    </div>
  );
}

/** Botão enigmático do Portal Origin — canto visível, sem link, restrito ao plano. */
export function BotaoOriginEnigmaticoPrototipo() {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="relative inline-flex flex-col items-end">
      <button
        type="button"
        onClick={() => setAberto((a) => !a)}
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

export function BadgeDepartamento({ departamento }: { departamento: string }) {
  const cor = DEPARTAMENTO_COR[departamento as keyof typeof DEPARTAMENTO_COR] || "bg-slate-500/10 text-slate-600 border-slate-500/20";
  const label = DEPARTAMENTO_LABEL[departamento as keyof typeof DEPARTAMENTO_LABEL] || departamento;
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cor}`}>
      {label}
    </span>
  );
}

export function ChipStatus({ status }: { status: string }) {
  const variantes: Record<string, string> = {
    EM_PRODUCAO: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    ATRASADA: "bg-danger/10 text-danger border-danger/20",
    AGUARDANDO: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    REVISAO: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    REQUER_AJUSTE: "bg-orange-500/10 text-orange-600 border-orange-500/20",
    APROVADA: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    CONCLUIDA: "bg-slate-500/10 text-slate-600 border-slate-500/20",
    PUBLICADA: "bg-emerald-600/10 text-emerald-700 border-emerald-600/20",
    ABERTA: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    VENCIDA: "bg-danger/10 text-danger border-danger/20",
    PAGA: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    ATRASADA_COBRANCA: "bg-danger/10 text-danger border-danger/20",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${variantes[status] || "bg-slate-500/10 text-slate-600 border-slate-500/20"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}
