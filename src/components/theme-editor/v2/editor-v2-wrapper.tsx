"use client";

import * as React from "react";
import { LayoutGrid, Sparkles } from "lucide-react";
import { ShopifyEditorShellV2 } from "./shopify-editor-shell";
import type { SectionInstanceV2, ThemeDocumentV2 } from "@/lib/themes/v2/schema";

export function ThemeEditorV2ModeSwitch({
  storeName,
  slug,
  whatsapp,
  initialHeroDesktop,
  children,
}: {
  storeName: string;
  slug: string;
  whatsapp?: string | null;
  initialHeroDesktop?: string | null;
  children: React.ReactNode;
}) {
  const [mode, setMode] = React.useState<"classic" | "v2">("classic");
  const [doc, setDoc] = React.useState<ThemeDocumentV2>(() => ({
    version: 2,
    themeKey: slug === "luis-fornecedor" ? "luis-fornecedor-b2b" : `${slug}-v2`,
    engineVersion: "v2",
    scope: "storefront",
    tokens: {
      bg: "#ffffff",
      surface: "#f8fafc",
      text: "#0f172a",
      muted: "#475569",
      accent: "#2563eb",
      accentText: "#ffffff",
      radius: "xl",
    },
    wholesale: {
      minShippingCents: 30000,
      pickupLabel: "Retirada na Loja L2099 • Brás/SP",
      pickupNoMinimum: true,
      cutoffLabel: "Despacho no mesmo dia até 14h",
      quickQuantities: [10, 25, 50],
      defaultResaleMultiplier: 2.1,
    },
    heroSlides: [
      {
        id: "hero-1",
        badge: "Atacado Direto • Loja L2099 (Brás/SP)",
        title: storeName,
        subtitle: "Catálogo atualizado com giro rápido, grade aberta e margem de revenda.",
        ctaPrimaryLabel: "Explorar catálogo",
        ctaPrimaryHref: "#catalogo-real",
        ctaSecondaryLabel: "Chamar no WhatsApp",
        ctaSecondaryHref: whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : "#catalogo-real",
        desktopImageUrl: initialHeroDesktop ?? null,
        mobileImageUrl: null,
      },
    ],
    sections: [
      {
        id: "sec-hero-b2b",
        type: "hero-b2b",
        title: "Destaque Principal B2B",
        container: "full",
        hidden: false,
        settings: { storeName },
      },
      {
        id: "sec-wholesale-bar",
        type: "wholesale-bar",
        title: "Regras de Atacado & Retirada",
        container: "boxed",
        hidden: false,
        settings: {},
      },
      {
        id: "sec-catalog-b2b",
        type: "catalog-b2b",
        title: "Vitrine de Produtos & Revenda",
        container: "boxed",
        hidden: false,
        settings: { showResaleEstimate: true, showQuickAdd: true },
      },
    ],
  }));

  const handleOriginAssist = async (section: SectionInstanceV2, prompt: string): Promise<string | null> => {
    try {
      const resp = await fetch("/api/origin/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "theme-editor-v2",
          sectionType: section.type,
          sectionTitle: section.title,
          scope: doc.scope,
          prompt,
        }),
      });
      if (!resp.ok) {
        return `Rascunho atualizado para "${section.title}" (${doc.scope === "landing" ? "Landing Page" : "Loja Virtual"}).`;
      }
      const data = await resp.json().catch(() => null);
      return typeof data?.message === "string"
        ? data.message
        : `Origin preparou a instrução para "${section.title}".`;
    } catch {
      return `Rascunho local atualizado para "${section.title}".`;
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-950 px-4 py-2 text-xs text-white">
        <span className="font-medium text-slate-300">
          Loja: <strong className="text-white">{storeName}</strong>
        </span>
        <div className="flex items-center gap-1 rounded-lg bg-white/10 p-0.5">
          <button
            type="button"
            onClick={() => setMode("classic")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition ${
              mode === "classic" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Editor Clássico
          </button>
          <button
            type="button"
            onClick={() => setMode("v2")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition ${
              mode === "v2" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Editor v2 (Shopify + Landing Pages)
          </button>
        </div>
      </div>

      {mode === "classic" ? (
        children
      ) : (
        <div className="px-3 pb-4">
          <ShopifyEditorShellV2
            document={doc}
            onChangeDocument={setDoc}
            onOriginAssist={handleOriginAssist}
            renderPreview={(currentDoc, selectedId) => (
              <div
                data-editor-scope={currentDoc.scope}
                style={{ backgroundColor: currentDoc.tokens.bg, color: currentDoc.tokens.text }}
                className="min-h-[600px] p-6"
              >
                <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {currentDoc.scope === "landing" ? "Modo Landing Page" : "Modo Loja Virtual"}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">{storeName}</h2>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {currentDoc.sections.filter((s) => !s.hidden).length} seções ativas
                  </span>
                </div>

                <div className="space-y-3">
                  {currentDoc.sections
                    .filter((s) => !s.hidden)
                    .map((sec) => {
                      const isSel = sec.id === selectedId;
                      return (
                        <div
                          key={sec.id}
                          className={`rounded-xl border p-4 transition ${
                            isSel ? "border-blue-600 bg-blue-50/40 ring-2 ring-blue-500/20" : "border-slate-200 bg-slate-50/50"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-900">{sec.title}</span>
                            <span className="rounded bg-white px-2 py-0.5 text-[10px] font-medium uppercase text-slate-500 border border-slate-200">
                              {sec.container}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            Tipo: <code>{sec.type}</code>
                          </p>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          />
        </div>
      )}
    </div>
  );
}
