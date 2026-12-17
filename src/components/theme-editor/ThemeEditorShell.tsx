/**
 * src/components/theme-editor/ThemeEditorShell.tsx
 * Fase 1 — Shell do editor de aparências.
 * Layout: barra superior, navegação por partes da loja, painel inspetor, prévia ao vivo, JSON.
 * Zero `any`. React 19 + Tailwind CSS.
 */

"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  type EditorState,
  type PartKey,
  type BannerSlotKey,
  validatePartState,
} from "@/lib/theme-engine/editor-schemas";
import {
  INITIAL_STATE,
  COLOR_SCHEMES,
  RADIUS_OPTIONS,
  FONT_OPTIONS,
  getPresetsForPart,
  getDefaultPreset,
  applyPreset,
} from "@/lib/theme-engine/editor-presets";
import {
  editorToThemeConnector,
  generateEditorPayload,
} from "@/lib/theme-engine/editor-connectors";
import { ThemeLivePreview } from "./ThemeLivePreview";

type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

function ToggleRow({ label, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-slate-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 transition-colors focus:outline-none ${
          checked
            ? "border-emerald-500 bg-emerald-500/15"
            : "border-slate-700 bg-slate-800"
        }`}
      >
        <span
          className={`block h-3 w-3 rounded-full bg-white shadow ring-0 transition-transform ${
            checked ? "translate-x-4" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export function ThemeEditorShell({
  initialState,
  onSave,
}: {
  initialState?: Partial<EditorState>;
  onSave?: (payload: string) => void;
}) {
  const [state, setState] = useState<EditorState>(() => {
    if (!initialState) return INITIAL_STATE;
    return { ...INITIAL_STATE, ...initialState } as EditorState;
  });
  const [selectedPart, setSelectedPart] = useState<PartKey>("global");
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activePage, setActivePage] = useState<"home" | "categoria" | "produto" | "carrinho" | "checkout">("home");

  const [history, setHistory] = useState<EditorState[]>([INITIAL_STATE]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const currentScheme = useMemo(
    () => COLOR_SCHEMES.find((s) => s.id === state.global.colorSchemeId),
    [state.global.colorSchemeId]
  );
  const currentRadius = useMemo(
    () => RADIUS_OPTIONS.find((r) => r.id === state.global.radiusId),
    [state.global.radiusId]
  );
  const currentFont = useMemo(
    () => FONT_OPTIONS.find((f) => f.id === state.global.fontId),
    [state.global.fontId]
  );
  const partPresets = useMemo(
    () => getPresetsForPart(selectedPart),
    [selectedPart]
  );
  const currentPreset = useMemo(() => {
    const p = getDefaultPreset(selectedPart);
    return p ?? "";
  }, [selectedPart]);

  const updateField = useCallback(
    (part: PartKey, field: string, value: unknown) => {
      const next = { ...state, [part]: { ...(state[part] as Record<string, unknown>), [field]: value } };
      const validation = validatePartState(part, next[part]);
      if (!validation.ok) {
        console.error(`Erro de validação em ${part}.${field}:`, validation.issues);
        return;
      }
      setState(next as EditorState);
      setHistory((prev) => [...prev.slice(0, prev.length), next as EditorState]);
      setHistoryIndex((h) => h + 1);
    },
    [state]
  );

  const updateBannerSlot = useCallback(
    (slotKey: BannerSlotKey, field: string, value: unknown) => {
      const nextSlots = { ...state.banners.slots, [slotKey]: { ...state.banners.slots[slotKey], [field]: value } };
      const validation = validatePartState("banners", { ...state.banners, slots: nextSlots });
      if (!validation.ok) {
        console.error(`Erro de validação no banner ${slotKey}:`, validation.issues);
        return;
      }
      setState((prev) => ({
        ...prev,
        banners: { ...prev.banners, slots: nextSlots },
      }));
    },
    [state]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setState(history[nextIndex] ?? INITIAL_STATE);
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setState(history[nextIndex] ?? INITIAL_STATE);
    }
  }, [history, historyIndex]);

  const handleSave = useCallback(() => {
    const payload = generateEditorPayload(state);
    setIsSaving(true);
    if (onSave) {
      onSave(payload);
    }
    setIsSaving(false);
  }, [state, onSave]);

  const partsConfig = useMemo(() => [
    { key: "global" as PartKey, label: "Global", icon: "palette" },
    { key: "topo" as PartKey, label: "Topo", icon: "layout" },
    { key: "menus" as PartKey, label: "Menus", icon: "menu" },
    { key: "mobile" as PartKey, label: "Mobile", icon: "smartphone" },
    { key: "modulosExtras" as PartKey, label: "Módulos extras", icon: "puzzle" },
    { key: "boxProduto" as PartKey, label: "Box do produto", icon: "package" },
    { key: "paginaProduto" as PartKey, label: "Página produto", icon: "file-text" },
    { key: "checkout" as PartKey, label: "Checkout", icon: "credit-card" },
    { key: "rodape" as PartKey, label: "Rodapé", icon: "layout-bottom" },
    { key: "banners" as PartKey, label: "Banners", icon: "image" },
  ], []);

  const partConfig = partsConfig.find((p) => p.key === selectedPart);

  const isPartEnabled = (key: PartKey) => {
    const part = state[key] as Record<string, unknown>;
    return part.enabled ?? true;
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-900">
      {/* Top bar */}
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-bold text-white">Theme Studio</h1>
          <span className="text-[10px] text-slate-400">Fase 1 • Editor + Banners</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={historyIndex === 0}
            onClick={handleUndo}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50"
            aria-label="Desfazer"
          >
            ↩
          </button>
          <button
            type="button"
            disabled={historyIndex >= history.length - 1}
            onClick={handleRedo}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50"
            aria-label="Refazer"
          >
            ↪
          </button>
          <label className="flex items-center gap-2 text-[11px] font-medium text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isMobilePreview}
              onChange={() => setIsMobilePreview(!isMobilePreview)}
              className="rounded border-slate-600 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
            Mobile 360px
          </label>
          <button
            type="button"
            onClick={() => setShowJson(true)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
            aria-label="JSON"
          >
            {}</button>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50"
            aria-label="Salvar"
          >
            Salvar
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: parts navigation */}
        <aside
          className="border-r border-slate-800 bg-slate-900 p-3 lg:block hidden lg:flex flex-col"
        >
          <h2 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Partes da loja</h2>
          <ul className="space-y-1">
            {partsConfig.map((p) => {
              const isEnabled = isPartEnabled(p.key);
              const isActive = selectedPart === p.key;
              return (
                <li key={p.key}>
                  <button
                    type="button"
                    onClick={() => setSelectedPart(p.key)}
                    className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-xs transition ${
                      isActive
                        ? "border-indigo-600 bg-indigo-600/20 text-white"
                        : !isEnabled
                        ? "border-slate-700 bg-slate-800 text-slate-500"
                        : "border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        isEnabled
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : "border-slate-700 bg-slate-800 text-slate-400"
                      }`}
                    >
                      {isEnabled ? "👁" : "🙈"}
                    </span>
                    {p.label}
                    {!isEnabled && (
                      <span className="ml-auto text-[9px] text-slate-500">desativado</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Center: inspector panel */}
        <section
          className="p-4 lg:block hidden lg:flex flex-col"
          aria-label="Inspetor de propriedades"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl">
            <div className="border-b border-slate-800 pb-3 mb-3">
              <h2 className="text-sm font-bold text-white">{partConfig?.label ?? selectedPart}</h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Edição em tempo real validada por schema Zod.
              </p>
            </div>

            {partPresets.length > 0 && (
              <div className="mb-4">
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Preset estrutural
                </label>
                <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-950 p-1">
                  {partPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        const defaultPreset = getDefaultPreset(selectedPart);
                        if (defaultPreset === preset.id) return;
                        const partState = state[selectedPart] as Record<string, unknown>;
                        updateField(selectedPart, "preset", preset.id);
                      }}
                      className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                        currentPreset === preset.id
                          ? "bg-indigo-600 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Global section fields */}
            {selectedPart === "global" && (
              <>
                <div className="mb-4">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <span className="h-3.5 w-3.5 text-indigo-400">🎨</span>
                    Paleta de Cores
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {COLOR_SCHEMES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => updateField("global", "colorSchemeId", c.id)}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs ${
                          state.global.colorSchemeId === c.id
                            ? "border-indigo-500 bg-indigo-500/15 text-white"
                            : "border-slate-700 bg-slate-950 text-slate-300"
                        }`}
                      >
                        <span className="h-4 w-4 rounded-full" style={{ backgroundColor: c.primary }} />
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <span className="h-3.5 w-3.5 text-indigo-400">🔤</span>
                    Tipografia
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {FONT_OPTIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => updateField("global", "fontId", f.id)}
                        className={`rounded-lg border px-2 py-1.5 text-[10px] font-semibold ${
                          state.global.fontId === f.id
                            ? "border-indigo-500 bg-indigo-500/20 text-white"
                            : "border-slate-700 bg-slate-950 text-slate-400"
                        }`}
                      >
                        {f.label.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-4 space-y-2 border-t border-slate-800 pt-3">
                  <ToggleRow
                    label="Barra de Anúncio"
                    checked={state.global.announcementEnabled}
                    onChange={(v) => updateField("global", "announcementEnabled", v)}
                  />
                  <input
                    type="text"
                    value={state.global.announcementText}
                    onChange={(e) =>
                      updateField("global", "announcementText", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </>
            )}

            {/* Topo section fields */}
            {selectedPart === "topo" && (
              <>
                <input
                  type="text"
                  value={state.topo.storeName}
                  onChange={(e) => updateField("topo", "storeName", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="Nome da loja"
                />
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-300">Altura do topo</span>
                    <span className="font-mono text-indigo-300">{state.topo.heightPx}px</span>
                  </div>
                  <input
                    type="range"
                    min={48}
                    max={120}
                    value={state.topo.heightPx}
                    onChange={(e) => updateField("topo", "heightPx", Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div>
                    <span className="mb-1 block text-[10px] text-slate-400">Fundo</span>
                    <input
                      type="color"
                      value={state.topo.backgroundColor}
                      onChange={(e) => updateField("topo", "backgroundColor", e.target.value)}
                      className="h-8 w-full cursor-pointer rounded border border-slate-700 bg-slate-950"
                    />
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] text-slate-400">Texto</span>
                    <input
                      type="color"
                      value={state.topo.textColor}
                      onChange={(e) => updateField("topo", "textColor", e.target.value)}
                      className="h-8 w-full cursor-pointer rounded border border-slate-700 bg-slate-950"
                    />
                  </div>
                </div>
                <ToggleRow label="Topo fixo (sticky)" checked={state.topo.sticky} onChange={(v) => updateField("topo", "sticky", v)} />
                <ToggleRow label="Exibir busca" checked={state.topo.showSearch} onChange={(v) => updateField("topo", "showSearch", v)} />
                <ToggleRow label="Exibir carrinho" checked={state.topo.showCart} onChange={(v) => updateField("topo", "showCart", v)} />
                <ToggleRow label="Exibir WhatsApp" checked={state.topo.showWhatsapp} onChange={(v) => updateField("topo", "showWhatsapp", v)} />
              </>
            )}

            {/* Menus section fields */}
            {selectedPart === "menus" && (
              <>
                <ul className="space-y-1.5 mb-3">
                  {state.menus.items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs">
                      <span className="truncate">{item.label}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextItems = state.menus.items.filter((i) => i.id !== item.id);
                          updateField("menus", "items", nextItems);
                        }}
                        className="text-slate-400 hover:text-rose-400"
                        aria-label={`Remover ${item.label}`}
                      >
                        🗑
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-1.5 mb-3">
                  <input
                    type="text"
                    placeholder="Link"
                    className="w-1/2 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="/rota"
                    className="w-1/3 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-white"
                  />
                  <button type="button" className="rounded-lg bg-indigo-600 px-2 text-white">+</button>
                </div>
                <ToggleRow label="Menus ativados" checked={state.menus.enabled} onChange={(v) => updateField("menus", "enabled", v)} />
              </>
            )}

            {/* Mobile section fields */}
            {selectedPart === "mobile" && (
              <>
                <ToggleRow label="Menu hambúrguer" checked={state.mobile.showHamburgerMenu} onChange={(v) => updateField("mobile", "showHamburgerMenu", v)} />
                <ToggleRow label="Barra superior fixa" checked={state.mobile.fixedTopBar} onChange={(v) => updateField("mobile", "fixedTopBar", v)} />
                <ToggleRow label="Bottom-bar fixa" checked={state.mobile.fixedBottomBar} onChange={(v) => updateField("mobile", "fixedBottomBar", v)} />
                <ToggleRow label="Rótulos nos ícones" checked={state.mobile.showLabels} onChange={(v) => updateField("mobile", "showLabels", v)} />
                <ToggleRow label="Mobile ativado" checked={state.mobile.enabled} onChange={(v) => updateField("mobile", "enabled", v)} />
              </>
            )}

            {/* Módulos extras section fields */}
            {selectedPart === "modulosExtras" && (
              <>
                <input
                  type="text"
                  value={state.modulosExtras.highlightText}
                  onChange={(e) => updateField("modulosExtras", "highlightText", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="Texto de destaque"
                />
                <ToggleRow label="Barra de confiança" checked={state.modulosExtras.showTrustBar} onChange={(v) => updateField("modulosExtras", "showTrustBar", v)} />
                <ToggleRow label="Cronômetro ao vivo" checked={state.modulosExtras.showCountdown} onChange={(v) => updateField("modulosExtras", "showCountdown", v)} />
                <ToggleRow label="Depoimentos" checked={state.modulosExtras.showTestimonials} onChange={(v) => updateField("modulosExtras", "showTestimonials", v)} />
                <ToggleRow label="Newsletter (Cupom 10% OFF)" checked={state.modulosExtras.showNewsletter} onChange={(v) => updateField("modulosExtras", "showNewsletter", v)} />
                <ToggleRow label="FAQ sanfona" checked={state.modulosExtras.showFaq} onChange={(v) => updateField("modulosExtras", "showFaq", v)} />
                <ToggleRow label="Botão flutuante WhatsApp" checked={state.modulosExtras.showFloatingWhatsapp} onChange={(v) => updateField("modulosExtras", "showFloatingWhatsapp", v)} />
                <ToggleRow label="Módulos extras ativados" checked={state.modulosExtras.enabled} onChange={(v) => updateField("modulosExtras", "enabled", v)} />
              </>
            )}

            {/* Box produto section fields */}
            {selectedPart === "boxProduto" && (
              <>
                <input
                  type="text"
                  value={state.boxProduto.buyButtonLabel}
                  onChange={(e) => updateField("boxProduto", "buyButtonLabel", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="Label do botão comprar"
                />
                <ToggleRow label="Imagem" checked={state.boxProduto.showImage} onChange={(v) => updateField("boxProduto", "showImage", v)} />
                <ToggleRow label="Swatches de cor / miniaturas" checked={state.boxProduto.showThumbnails} onChange={(v) => updateField("boxProduto", "showThumbnails", v)} />
                <ToggleRow label="Selos (-18% / Frete / Pix)" checked={state.boxProduto.showBadges} onChange={(v) => updateField("boxProduto", "showBadges", v)} />
                <ToggleRow label="Preço Pix e parcelas" checked={state.boxProduto.showPrice} onChange={(v) => updateField("boxProduto", "showPrice", v)} />
                <ToggleRow label="Descrição curta" checked={state.boxProduto.showDescription} onChange={(v) => updateField("boxProduto", "showDescription", v)} />
                <ToggleRow label="Variações (tamanhos)" checked={state.boxProduto.showVariations} onChange={(v) => updateField("boxProduto", "showVariations", v)} />
                <ToggleRow label="Botão Comprar" checked={state.boxProduto.showBuyButton} onChange={(v) => updateField("boxProduto", "showBuyButton", v)} />
                <ToggleRow label="Box produto ativado" checked={state.boxProduto.enabled} onChange={(v) => updateField("boxProduto", "enabled", v)} />
              </>
            )}

            {/* Página produto section fields */}
            {selectedPart === "paginaProduto" && (
              <>
                <ToggleRow label="Breadcrumbs" checked={state.paginaProduto.showBreadcrumbs} onChange={(v) => updateField("paginaProduto", "showBreadcrumbs", v)} />
                <ToggleRow label="Abas (Descrição/Ficha/Aval.)" checked={state.paginaProduto.showTabs} onChange={(v) => updateField("paginaProduto", "showTabs", v)} />
                <ToggleRow label="Produtos relacionados" checked={state.paginaProduto.showRelated} onChange={(v) => updateField("paginaProduto", "showRelated", v)} />
                <ToggleRow label="Sticky Buy Bar no mobile" checked={state.paginaProduto.showStickyBuyBar} onChange={(v) => updateField("paginaProduto", "showStickyBuyBar", v)} />
                <ToggleRow label="Página produto ativada" checked={state.paginaProduto.enabled} onChange={(v) => updateField("paginaProduto", "enabled", v)} />
              </>
            )}

            {/* Checkout section fields */}
            {selectedPart === "checkout" && (
              <>
                <div className="mb-3">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-300">Parcelas máximas</span>
                    <span className="font-mono text-indigo-300">{state.checkout.maxInstallments}x</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    value={state.checkout.maxInstallments}
                    onChange={(e) => updateField("checkout", "maxInstallments", Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
                <div className="mb-3">
                  <label className="mb-1 block text-xs text-slate-300">Desconto no Pix (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={state.checkout.pixDiscountPercent}
                    onChange={(e) =>
                      updateField(
                        "checkout",
                        "pixDiscountPercent",
                        Math.max(0, Math.min(30, Number(e.target.value) || 0))
                      )
                    }
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <ToggleRow label="PIX habilitado" checked={state.checkout.enablePix} onChange={(v) => updateField("checkout", "enablePix", v)} />
                <ToggleRow label="Cartão habilitado" checked={state.checkout.enableCard} onChange={(v) => updateField("checkout", "enableCard", v)} />
                <ToggleRow label="Boleto habilitado" checked={state.checkout.enableBoleto} onChange={(v) => updateField("checkout", "enableBoleto", v)} />
                <ToggleRow label="Exigir endereço completo" checked={state.checkout.requireFullAddress} onChange={(v) => updateField("checkout", "requireFullAddress", v)} />
                <ToggleRow label="Checkout ativado" checked={state.checkout.enabled} onChange={(v) => updateField("checkout", "enabled", v)} />
              </>
            )}

            {/* Rodapé section fields */}
            {selectedPart === "rodape" && (
              <>
                <input
                  type="email"
                  value={state.rodape.contactEmail}
                  onChange={(e) => updateField("rodape", "contactEmail", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="E-mail de contato"
                />
                <textarea
                  rows={2}
                  value={state.rodape.legalText}
                  onChange={(e) => updateField("rodape", "legalText", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="Texto legal"
                />
                <ToggleRow label="Exibir links institucionais" checked={state.rodape.showLinks} onChange={(v) => updateField("rodape", "showLinks", v)} />
                <ToggleRow label="Exibir redes sociais" checked={state.rodape.showSocial} onChange={(v) => updateField("rodape", "showSocial", v)} />
                <ToggleRow label="Rodapé ativado" checked={state.rodape.enabled} onChange={(v) => updateField("rodape", "enabled", v)} />
              </>
            )}

            {/* Banners section fields */}
            {selectedPart === "banners" && (
              <>
                <div className="mb-3">
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">Slot do sistema (8 posições)</label>
                  <select
                    value={selectedPart === "banners" ? "home_hero" : "home_hero"}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  >
                    {Object.entries({
                      home_hero: "Home Hero",
                      home_tarja: "Home Tarja",
                      home_mini_banners: "Home Mini Banners",
                      home_vitrine_split: "Home Vitrine Split",
                      home_duplo: "Home Duplo",
                      category_top: "Categoria Top",
                      pdp_inline: "PDP Inline",
                      cart_upsell: "Cart Upsell",
                    }).map(([k, label]) => (
                      <option key={k} value={k}>{label}</option>
                    ))}
                  </select>
                </div>
                <ToggleRow label="Slot ativo" checked={state.banners.slots.home_hero.active} onChange={(v) => updateBannerSlot("home_hero", "active", v)} />
                <input
                  type="text"
                  placeholder="Título do banner"
                  value={state.banners.slots.home_hero.title ?? ""}
                  onChange={(e) => updateBannerSlot("home_hero", "title", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Subtítulo"
                  value={state.banners.slots.home_hero.subtitle ?? ""}
                  onChange={(e) => updateBannerSlot("home_hero", "subtitle", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Texto do botão (CTA)"
                  value={state.banners.slots.home_hero.ctaLabel ?? ""}
                  onChange={(e) => updateBannerSlot("home_hero", "ctaLabel", e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-300">Overlay escuro</span>
                    <span className="font-mono text-indigo-300">{state.banners.slots.home_hero.overlayOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={80}
                    value={state.banners.slots.home_hero.overlayOpacity}
                    onChange={(e) => updateBannerSlot("home_hero", "overlayOpacity", Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>
                <ToggleRow label="Banners ativados" checked={state.banners.enabled} onChange={(v) => updateField("banners", "enabled", v)} />
              </>
            )}
          </div>
        </section>

        {/* Right: live storefront preview */}
        <ThemeLivePreview
          state={state}
          scheme={currentScheme}
          radius={currentRadius}
          font={currentFont}
          isMobile={isMobilePreview}
          activePage={activePage}
          onSelectPage={(page: string) => setActivePage(page as "home" | "categoria" | "produto" | "carrinho" | "checkout")}
        />
      </main>

      {/* JSON Modal */}
      {showJson && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h2 className="text-sm font-bold text-white">JSON Validado & Conectores</h2>
                <p className="text-[11px] text-slate-400">
                  EditorToTheme • BannerConnector • VitrineConnector • ThemeStoreConnector
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowJson(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800"
                aria-label="Fechar"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950 p-4">
              <pre className="font-mono text-[11px] leading-relaxed text-emerald-300">
                {generateEditorPayload(state)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
