"use client";
import * as React from "react";
import { Sparkles, Sliders, Layout, Eye, EyeOff } from "lucide-react";
import type { ContainerMode } from "@/lib/themes/v2/types";
import type { SectionInstanceV2 } from "@/lib/themes/v2/schema";

type TabKey = "content" | "style" | "origin";

export function InspectorV2({
  section,
  onChangeSection,
  onOriginAssist,
}: {
  section: SectionInstanceV2 | null;
  onChangeSection: (next: SectionInstanceV2) => void;
  onOriginAssist?: (prompt: string) => Promise<string | null>;
}) {
  const [tab, setTab] = React.useState<TabKey>("content");
  const [prompt, setPrompt] = React.useState("");
  const [loadingOrigin, setLoadingOrigin] = React.useState(false);
  const [originNote, setOriginNote] = React.useState<string | null>(null);

  if (!section) {
    return (
      <aside className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        <div>
          <p className="font-semibold text-slate-900">Inspetor da Seção</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Selecione uma seção na árvore à esquerda ou na prévia para editar largura, textos, banners e ações do Origin.
          </p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
          Atalhos: <span className="font-medium text-slate-700">Ctrl+Z</span> desfazer •{" "}
          <span className="font-medium text-slate-700">Ctrl+S</span> salvar rascunho
        </div>
      </aside>
    );
  }

  const updateSetting = (key: string, val: unknown) => {
    onChangeSection({
      ...section,
      settings: {
        ...section.settings,
        [key]: val,
      },
    });
  };

  const handleRunOrigin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !onOriginAssist) return;
    setLoadingOrigin(true);
    setOriginNote(null);
    try {
      const res = await onOriginAssist(prompt.trim());
      setOriginNote(res ?? "Sugestão aplicada ao rascunho da seção.");
      setPrompt("");
    } catch {
      setOriginNote("Não foi possível consultar o Origin agora.");
    } finally {
      setLoadingOrigin(false);
    }
  };

  return (
    <aside className="flex h-full flex-col rounded-xl border border-slate-200 bg-white text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-slate-400">
            {section.type}
          </p>
          <p className="truncate text-sm font-semibold text-slate-900">{section.title}</p>
        </div>
        <button
          type="button"
          onClick={() => onChangeSection({ ...section, hidden: !section.hidden })}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          {section.hidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {section.hidden ? "Oculta" : "Visível"}
        </button>
      </div>

      <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50/70 p-1 text-xs font-medium">
        <button
          type="button"
          onClick={() => setTab("content")}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition ${
            tab === "content" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Layout className="h-3.5 w-3.5" />
          Conteúdo
        </button>
        <button
          type="button"
          onClick={() => setTab("style")}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition ${
            tab === "style" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Sliders className="h-3.5 w-3.5" />
          Estilo
        </button>
        <button
          type="button"
          onClick={() => setTab("origin")}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition ${
            tab === "origin" ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Origin
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-3.5 text-xs">
        {tab === "content" && (
          <>
            <div>
              <label className="mb-1 block font-medium text-slate-700">Título da seção no editor</label>
              <input
                type="text"
                value={section.title}
                onChange={(e) => onChangeSection({ ...section, title: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {section.type === "catalog-b2b" && (
              <div className="space-y-2.5 rounded-lg border border-slate-100 bg-slate-50 p-3">
                <label className="flex items-center justify-between font-medium text-slate-700">
                  <span>Exibir estimativa de revenda</span>
                  <input
                    type="checkbox"
                    checked={Boolean(section.settings.showResaleEstimate ?? true)}
                    onChange={(e) => updateSetting("showResaleEstimate", e.target.checked)}
                  />
                </label>
                <label className="flex items-center justify-between font-medium text-slate-700">
                  <span>Atalhos rápidos (+10 / +25 / +50 un)</span>
                  <input
                    type="checkbox"
                    checked={Boolean(section.settings.showQuickAdd ?? true)}
                    onChange={(e) => updateSetting("showQuickAdd", e.target.checked)}
                  />
                </label>
              </div>
            )}
          </>
        )}

        {tab === "style" && (
          <div className="space-y-3">
            <div>
              <span className="mb-1.5 block font-medium text-slate-700">Largura do container (v2)</span>
              <div className="grid grid-cols-2 gap-2">
                {(["full", "boxed"] as ContainerMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeSection({ ...section, container: mode })}
                    className={`rounded-lg border px-3 py-2 text-left font-medium transition ${
                      section.container === mode
                        ? "border-blue-600 bg-blue-50 text-blue-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-xs font-semibold">{mode === "full" ? "100% Largura" : "Contida (Boxed)"}</div>
                    <div className="text-[11px] opacity-75">
                      {mode === "full" ? "Sem margem lateral travada" : "Alinhada ao grid máximo"}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "origin" && (
          <form onSubmit={handleRunOrigin} className="space-y-3">
            <p className="leading-relaxed text-slate-600">
              Peça ao <strong>Origin</strong> para refinar a copy, ajustar a hierarquia de conversão ou montar blocos de landing page nesta seção.
            </p>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex.: Crie uma chamada direta para revendedores com foco em giro rápido e retirada no Brás..."
              className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loadingOrigin || !prompt.trim()}
              className="w-full rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loadingOrigin ? "Executando Origin..." : "Aplicar com Origin"}
            </button>
            {originNote && (
              <div className="rounded-lg border border-blue-100 bg-blue-50 p-2.5 text-xs text-blue-900">
                {originNote}
              </div>
            )}
          </form>
        )}
      </div>
    </aside>
  );
}
