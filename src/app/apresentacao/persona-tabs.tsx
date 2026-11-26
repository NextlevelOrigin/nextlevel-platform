"use client";

import { useState } from "react";
import { MODULOS, PERSONAS, type PersonaId } from "./_config";

export default function PersonaTabs() {
  const [ativa, setAtiva] = useState<PersonaId>("gestor");

  const personaAtiva = PERSONAS.find((p) => p.id === ativa) ?? PERSONAS[0];

  return (
    <section className="px-5 pb-16 sm:px-6 sm:pb-24">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[560px]">
            <h2
              className="font-extrabold tracking-tight text-white font-[family-name:var(--nl-font-display)]"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.4rem)", lineHeight: 1.15 }}
            >
              O mesmo módulo, três olhares diferentes
            </h2>
            <p className="mt-2 text-slate-400 font-[family-name:var(--nl-font-text)]">
              Cada pessoa da operação enxerga um valor distinto. A NextLevel entrega para todas.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PERSONAS.map((p) => {
              const ativo = ativa === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setAtiva(p.id)}
                  aria-pressed={ativo}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-3 sm:text-sm ${
                    ativo
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-900/40"
                      : "ap-glass text-slate-300 hover:border-violet-400/40 hover:text-white"
                  }`}
                >
                  <p.icon className="h-4 w-4 shrink-0" />
                  {p.short}
                </button>
              );
            })}
          </div>
        </div>

        <div key={ativa} className="ap-fade-in">
          <div className="ap-glass rounded-2xl p-5 sm:p-7 lg:p-8">
            <div className="mb-2 flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <personaAtiva.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-white font-[family-name:var(--nl-font-display)]">
                  {personaAtiva.label}
                </p>
                <p className="text-sm text-slate-400 font-[family-name:var(--nl-font-text)]">
                  {personaAtiva.description}
                </p>
              </div>
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {MODULOS.map((m) => (
                <li
                  key={m.id}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5 sm:p-4"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
                  <div>
                    <span className="text-sm font-semibold text-white font-[family-name:var(--nl-font-display)]">
                      {m.title}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 font-[family-name:var(--nl-font-text)]">
                      {m.valueProps[personaAtiva.id]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}