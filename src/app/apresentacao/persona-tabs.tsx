"use client";

import { useState } from "react";
import { MODULOS, PERSONAS, type PersonaId } from "./_config";

export default function PersonaTabs() {
  const [ativa, setAtiva] = useState<PersonaId>("gestor");

  const personaAtiva = PERSONAS.find((p) => p.id === ativa) ?? PERSONAS[0];

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight font-[family-name:var(--nl-font-display)]">
              O mesmo módulo, três olhares diferentes
            </h2>
            <p className="text-slate-600 mt-2 font-[family-name:var(--nl-font-text)]">
              Cada pessoa da operação enxerga um valor distinto. A NextLevel entrega para todas.
            </p>
          </div>
          <div className="flex gap-2">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setAtiva(p.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  ativa === p.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20 scale-[1.02]"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/40"
                }`}
              >
                <p.icon className="w-4 h-4" />
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div key={ativa} className="ap-fade-in">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                <personaAtiva.icon className="w-5 h-5" />
              </span>
              <div>
                <p className="font-bold text-slate-900 font-[family-name:var(--nl-font-display)]">
                  {personaAtiva.label}
                </p>
                <p className="text-sm text-slate-500 font-[family-name:var(--nl-font-text)]">
                  {personaAtiva.description}
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MODULOS.map((m) => (
                <li key={m.id} className="flex gap-3 items-start rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                  <div>
                    <span className="text-sm font-semibold text-slate-900 font-[family-name:var(--nl-font-display)]">
                      {m.title}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 font-[family-name:var(--nl-font-text)]">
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
