"use client";
import * as React from "react";
import { ArrowUp, ArrowDown, Monitor, Tablet, Smartphone, Store, Sparkles } from "lucide-react";
import type { PageScopeV2, SectionInstanceV2, ThemeDocumentV2 } from "@/lib/themes/v2/schema";
import { InspectorV2 } from "./inspector-v2";

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "360px",
};

export function ShopifyEditorShellV2({
  document,
  onChangeDocument,
  renderPreview,
  onOriginAssist,
}: {
  document: ThemeDocumentV2;
  onChangeDocument: (next: ThemeDocumentV2) => void;
  renderPreview: (doc: ThemeDocumentV2, selectedSectionId: string | null) => React.ReactNode;
  onOriginAssist?: (section: SectionInstanceV2, prompt: string) => Promise<string | null>;
}) {
  const [viewport, setViewport] = React.useState<ViewportMode>("desktop");
  const [selectedId, setSelectedId] = React.useState<string | null>(document.sections[0]?.id ?? null);

  const selectedSection = React.useMemo(
    () => document.sections.find((s) => s.id === selectedId) ?? null,
    [document.sections, selectedId],
  );

  const moveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= document.sections.length) return;
    const copy = [...document.sections];
    const [item] = copy.splice(index, 1);
    if (!item) return;
    copy.splice(target, 0, item);
    onChangeDocument({ ...document, sections: copy });
  };

  const updateSection = (nextSec: SectionInstanceV2) => {
    onChangeDocument({
      ...document,
      sections: document.sections.map((s) => (s.id === nextSec.id ? nextSec : s)),
    });
  };

  const setScope = (scope: PageScopeV2) => {
    onChangeDocument({ ...document, scope });
  };

  return (
    <div className="flex min-h-[760px] flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-100/80 p-3">
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            Engine v2
          </span>
          <span className="text-sm font-semibold text-slate-900">{document.themeKey}</span>
        </div>

        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setScope("storefront")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition ${
              document.scope === "storefront" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
            }`}
          >
            <Store className="h-3.5 w-3.5" />
            Loja Virtual
          </button>
          <button
            type="button"
            onClick={() => setScope("landing")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition ${
              document.scope === "landing" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Landing Page
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
          {(
            [
              { key: "desktop", label: "1440px", icon: Monitor },
              { key: "tablet", label: "768px", icon: Tablet },
              { key: "mobile", label: "360px", icon: Smartphone },
            ] as const
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setViewport(key)}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                viewport === key ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-[260px_minmax(0,1fr)_310px]">
        <nav
          aria-label="Estrutura de seções"
          className="rounded-xl border border-slate-200 bg-white p-3"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Seções ({document.sections.length})
          </p>
          <ul className="space-y-1.5">
            {document.sections.map((sec, idx) => {
              const active = sec.id === selectedId;
              return (
                <li
                  key={sec.id}
                  className={`flex items-center justify-between gap-1 rounded-lg border px-2.5 py-2 text-xs transition ${
                    active
                      ? "border-blue-600 bg-blue-50/70 text-blue-950"
                      : "border-slate-100 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(sec.id)}
                    className="min-w-0 flex-1 truncate text-left font-medium"
                  >
                    <span className="block truncate">{sec.title}</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">
                      {sec.container} {sec.hidden ? "• oculta" : ""}
                    </span>
                  </button>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      aria-label="Mover seção para cima"
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, -1)}
                      className="rounded p-1 text-slate-500 hover:bg-slate-200/60 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Mover seção para baixo"
                      disabled={idx === document.sections.length - 1}
                      onClick={() => moveSection(idx, 1)}
                      className="rounded p-1 text-slate-500 hover:bg-slate-200/60 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <section className="flex items-start justify-center overflow-auto rounded-xl border border-slate-200 bg-slate-200/60 p-3">
          <div
            style={{ width: VIEWPORT_WIDTH[viewport] }}
            className="min-h-[640px] max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all"
          >
            {renderPreview(document, selectedId)}
          </div>
        </section>

        <InspectorV2
          section={selectedSection}
          onChangeSection={updateSection}
          onOriginAssist={
            onOriginAssist && selectedSection
              ? (prompt) => onOriginAssist(selectedSection, prompt)
              : undefined
          }
        />
      </div>
    </div>
  );
}
