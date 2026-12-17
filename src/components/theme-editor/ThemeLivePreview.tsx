/**
 * src/components/theme-editor/ThemeLivePreview.tsx
 * Fase 1 — Pré-visualização ao vivo da loja pública.
 * Renderiza a vitrine com base no estado do editor (topo, menus, mobile, módulos, box produto, página produto, checkout, rodapé, banners).
 * Zero `any`. React 19 + Tailwind CSS.
 */

"use client";

import { useState } from "react";

import type { EditorState, ColorScheme } from "@/lib/theme-engine/editor-schemas";

type LivePreviewProps = {
  state: EditorState;
  scheme: ColorScheme | undefined;
  radius: { id: string; label: string; value: string } | undefined;
  font: { id: string; label: string; family: string; class: string } | undefined;
  isMobile: boolean;
  activePage: "home" | "categoria" | "produto" | "carrinho" | "checkout";
  onSelectPage: (page: string) => void;
};

const SAMPLE_PRODUCTS = [
  {
    id: "p1",
    name: "Tênis Performance Pro",
    category: "Calçados",
    priceCents: 29900,
    compareAtCents: 39900,
    rating: 4.9,
    reviewsCount: 128,
    sizes: ["38", "39", "40", "41", "42"],
    gradient: "from-indigo-700 via-violet-700 to-slate-900",
  },
  {
    id: "p2",
    name: "Camiseta Básica Orgânica",
    category: "Vestuário",
    priceCents: 8900,
    compareAtCents: 12900,
    rating: 4.7,
    reviewsCount: 86,
    sizes: ["P", "M", "G", "GG"],
    gradient: "from-rose-600 to-pink-700",
  },
  {
    id: "p3",
    name: "Moletom Capuz Premium",
    category: "Vestuário",
    priceCents: 14900,
    compareAtCents: 19900,
    rating: 4.8,
    reviewsCount: 64,
    sizes: ["P", "M", "G", "GG"],
    gradient: "from-emerald-700 to-teal-600",
  },
];

const HERO_SLIDES = [
  { bg: "from-slate-900 to-indigo-900", title: "Coleção Verão 2026", subtitle: "Estilo e conforto para o dia a dia.", cta: "Compre agora" },
  { bg: "from-rose-900 to-slate-900", title: "Desconto relâmpago", subtitle: "Até 40% OFF por tempo limitado.", cta: "Aproveitar" },
  { bg: "from-emerald-900 to-teal-900", title: "Novidades da semana", subtitle: "Lançamentos com frete grátis.", cta: "Ver coleção" },
];

const TESTIMONIALS = [
  { name: "Ana S.", city: "São Paulo", text: "Entrega rápida e produto de qualidade." },
  { name: "Carlos M.", city: "Rio de Janeiro", text: "Melhor custo-benefício que já encontrei." },
  { name: "Fernanda L.", city: "Belo Horizonte", text: "Atendimento excelente, recomendo!" },
];

const STORY_CATEGORIES = [
  { id: "1", label: "Lançamentos", gradient: "from-indigo-500 to-purple-600" },
  { id: "2", label: "Outlet", gradient: "from-rose-500 to-orange-600" },
  { id: "3", label: "Tech", gradient: "from-emerald-500 to-teal-600" },
];

const DEFAULT_PRODUCT: typeof SAMPLE_PRODUCTS[number] = SAMPLE_PRODUCTS[0]!;

function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

function calcPix(cents: number): number {
  return Math.round(cents * 0.9);
}

function calcInstallments(cents: number, count: number): { count: number; valueCents: number } {
  return { count, valueCents: Math.round(cents / count) };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c] ?? c));
}

function radiusClass(radius: { value: string } | undefined): { class: string; btnClass: string } {
  const r = Number(radius?.value ?? "4");
  return {
    class: `rounded-${r === 0 ? "none" : r <= 4 ? "sm" : r <= 8 ? "md" : "xl"}`,
    btnClass: `rounded-${r === 0 ? "none" : r <= 4 ? "sm" : r <= 8 ? "md" : "xl"}`,
  };
}

export function ThemeLivePreview({
  state,
  scheme,
  radius,
  font,
  isMobile,
  activePage,
  onSelectPage,
}: LivePreviewProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [pdpThumb, setPdpThumb] = useState(0);
  const [pdpSize, setPdpSize] = useState<string>("38");
  const [pdpQty, setPdpQty] = useState(1);
  const [cartItems, setCartItems] = useState<{ product: typeof DEFAULT_PRODUCT; qty: number; selectedSize: string }[]>([]);
  const [orderBumpAdded, setOrderBumpAdded] = useState(false);
  const [cepInput, setCepInput] = useState("");
  const [shippingQuote, setShippingQuote] = useState<{ id: string; label: string; days: string; priceCents: number }[] | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState<{ code: string; discountPercent: number; error?: boolean } | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [showJsonModal, setShowJsonModal] = useState(false);

  const r = radiusClass(radius);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotalCents = cartItems.reduce((sum, item) => sum + item.product.priceCents * item.qty, 0);
  const couponDiscountCents = couponApplied?.discountPercent ? Math.round((cartSubtotalCents * couponApplied.discountPercent) / 100) : 0;
  const shippingCostCents = 0;
  const cartTotalCents = Math.max(0, calcPix(cartSubtotalCents - couponDiscountCents) + shippingCostCents);
  const freeShippingRemaining = Math.max(0, 19900 - cartSubtotalCents);
  const freeShippingProgress = Math.min(100, (cartSubtotalCents / 19900) * 100);
  const countdownSec = 1234;

  const formatTimer = (sec: number): string => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleAddToCart = (product: typeof DEFAULT_PRODUCT, qty: number, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.selectedSize === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.selectedSize === size
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [...prev, { product, qty, selectedSize: size }];
    });
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, qty: Math.max(0, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const handleSimulateShipping = () => {
    setShippingQuote([
      { id: "pac", label: "PAC Econômico", days: "5–7d", priceCents: 1890 },
      { id: "sedex", label: "SEDEX Expresso", days: "1–2d", priceCents: 3290 },
    ]);
  };

  const handleApplyCoupon = () => {
    if (couponInput === "NEXT10") {
      setCouponApplied({ code: "NEXT10", discountPercent: 10 });
    } else {
      setCouponApplied({ code: couponInput, discountPercent: 0, error: true });
    }
  };

  const getOutline = (partKey: string): string => {
    return "border-2 border-transparent hover:border-indigo-400/50 transition-colors";
  };

  const renderHeader = () => {
    return (
      <header className="nl-header flex items-center justify-between px-3 py-2" style={{ height: state.topo.heightPx, backgroundColor: state.topo.backgroundColor, color: state.topo.textColor, borderBottom: "1px solid #e2e8f0", position: state.topo.sticky ? "sticky" : "static", top: 0, zIndex: 100 }}>
        <div className="flex items-center gap-2">
          {state.topo.showLogo !== false && (
            <div className="font-bold text-lg">{escapeHtml(state.topo.storeName)}</div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {state.topo.showSearch && (
            <input type="search" placeholder="Buscar produtos" className="w-32 px-2 py-1 rounded border border-slate-200 bg-white text-slate-900 text-[10px]" />
          )}
          {state.topo.showCart && (
            <button className="flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-900 text-[10px]">🛒 {cartCount}</button>
          )}
          {state.topo.showWhatsapp && (
            <a href="https://wa.me" className="px-2 py-1 rounded border border-slate-200 bg-emerald-500 text-white text-[10px]">💬</a>
          )}
        </div>
      </header>
    );
  };

  return (
    <section className="flex-1 overflow-y-auto bg-slate-50 p-2 sm:p-4">
      <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        <span>Clique em qualquer bloco da loja para editar</span>
        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-slate-300">
          {activePage.toUpperCase()} • {isMobile ? "360PX" : "DESKTOP"}
        </span>
      </div>

      <div className={`relative w-full max-w-[360px] mx-auto overflow-hidden rounded-2xl border border-slate-700 bg-white text-slate-900 shadow-2xl transition-all duration-300 ${font?.class ?? ""} ${isMobile ? "max-w-[360px]" : "max-w-full"}`}>
        {/* Announcement Bar */}
        {state.global.announcementEnabled && (
          <div
            onClick={() => onSelectPage("home")}
            className="cursor-pointer px-3 py-1.5 text-center text-[10px] font-semibold"
            style={{ backgroundColor: state.global.announcementBg, color: state.global.announcementTextColor }}
          >
            📢 {state.global.announcementText}
          </div>
        )}

        {renderHeader()}

        {/* Menus */}
        {state.menus.enabled && state.menus.preset !== "hamburger" && (
          <div onClick={() => onSelectPage("home")} className={getOutline("menus")}>
            <SectionTagPreview label="Menus" partKey="menus" />
            <nav className={`border-b border-slate-200 px-3 py-2 text-[11px] font-medium ${state.menus.preset === "vertical" ? "flex flex-col gap-1" : "flex items-center gap-3 overflow-x-auto"}`} style={{ backgroundColor: state.menus.backgroundColor, color: state.menus.textColor }}>
              {state.menus.items.map((item) => (
                <span key={item.id} onClick={(e) => { e.stopPropagation(); onSelectPage("categoria"); }} className="cursor-pointer whitespace-nowrap hover:opacity-80">{item.label}</span>
              ))}
              {state.menus.preset === "mega-menu" && <span className="ml-auto rounded bg-indigo-500/30 px-1.5 py-0.5 text-[9px] font-bold">MEGA</span>}
            </nav>
          </div>
        )}

        {/* HOME PAGE */}
        {activePage === "home" && (
          <>
            {state.banners.enabled && state.banners.preset !== "sem-banner" && state.banners.slots.home_hero.active && (
              <div onClick={() => onSelectPage("home")} className="p-2.5 cursor-pointer">
                <SectionTagPreview label="home_hero" partKey="banners" />
                <div className={`relative overflow-hidden px-5 py-8 text-center text-white ${HERO_SLIDES[heroIndex]?.bg ?? ""} ${r.class}`}>
                  <div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: state.banners.slots.home_hero.overlayOpacity / 100 }} />
                  <div className="relative z-10">
                    <p className="text-base font-extrabold">{heroIndex === 0 ? escapeHtml(state.banners.slots.home_hero.title ?? "") : HERO_SLIDES[heroIndex]?.title ?? ""}</p>
                    <p className="mt-1 text-[11px] opacity-90">{heroIndex === 0 ? escapeHtml(state.banners.slots.home_hero.subtitle ?? "") : HERO_SLIDES[heroIndex]?.subtitle ?? ""}</p>
                    <button type="button" onClick={(e) => { e.stopPropagation(); onSelectPage("categoria"); }} className="mt-3 inline-flex items-center gap-1 bg-white px-3.5 py-1.5 text-[10px] font-bold text-slate-900 shadow ${r.btnClass}">{heroIndex === 0 ? escapeHtml(state.banners.slots.home_hero.ctaLabel ?? "") : HERO_SLIDES[heroIndex]?.cta ?? ""} ›</button>
                  </div>
                </div>
              </div>
            )}

            {state.banners.enabled && state.banners.slots.home_tarja.active && (
              <div onClick={() => onSelectPage("home")} className="grid cursor-pointer grid-cols-2 gap-2 border-y border-slate-100 bg-slate-50 px-3 py-2.5 text-[9px] font-semibold text-slate-700 sm:grid-cols-4">
                <span className="flex items-center justify-center gap-1">🚚 Frete Rápido 24h</span>
                <span className="flex items-center justify-center gap-1">💳 {state.checkout.pixDiscountPercent}% OFF no Pix</span>
                <span className="flex items-center justify-center gap-1">💳 Até {state.checkout.maxInstallments}x s/ juros</span>
                <span className="flex items-center justify-center gap-1">🔄 Troca Grátis 30d</span>
              </div>
            )}

            <div className="flex gap-3 overflow-x-auto px-3 py-3">
              {STORY_CATEGORIES.map((st) => (
                <button key={st.id} type="button" onClick={() => { onSelectPage("categoria"); }} className="flex shrink-0 flex-col items-center gap-1">
                  <span className={`h-12 w-12 rounded-full bg-gradient-to-br p-0.5 shadow ${st.gradient}`}>
                    <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white">{st.label[0]}</span>
                  </span>
                  <span className="text-[9px] font-semibold text-slate-700">{st.label}</span>
                </button>
              ))}
            </div>

            {state.modulosExtras.enabled && state.modulosExtras.showCountdown && (
              <div onClick={() => onSelectPage("home")} className="flex cursor-pointer items-center justify-center gap-2 bg-rose-600 px-3 py-1.5 text-[10px] font-bold text-white">
                ⏱ {formatTimer(countdownSec)}
              </div>
            )}

            {state.boxProduto.enabled && (
              <div onClick={() => onSelectPage("home")} className="p-3 cursor-pointer">
                <SectionTagPreview label="Box do produto" partKey="boxProduto" />
                <div className="mb-2.5 flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">Mais vendidos da semana</h3>
                  <button type="button" onClick={(e) => { e.stopPropagation(); onSelectPage("categoria"); }} className="text-[10px] font-semibold" style={{ color: scheme?.primary }}>{"Ver todos →"}</button>
                </div>
                <div className={state.boxProduto.preset === "lista" ? "flex flex-col gap-2" : state.boxProduto.preset === "destaque" ? "grid grid-cols-1 gap-2.5" : "grid grid-cols-2 gap-2.5"}>
                  {SAMPLE_PRODUCTS.map((p) => (
                    <article key={p.id} className="border border-slate-200 rounded-lg p-2 bg-white">
                      <div className="h-24 bg-gradient-to-br {p.gradient} {r.class} mb-2" />
                      <h4 className="text-xs font-bold text-slate-900">{escapeHtml(p.name)}</h4>
                      <p className="text-[10px] font-bold text-emerald-700">{formatBRL(p.priceCents)}</p>
                      <button type="button" className="mt-1 w-full py-1 text-[10px] font-bold text-white bg-indigo-600 rounded ${r.btnClass}">Comprar</button>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {state.banners.enabled && state.banners.slots.home_mini_banners.active && (
              <div onClick={() => onSelectPage("home")} className="cursor-pointer px-3 py-2">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["Masculino", "Feminino", "Acessórios", "Outlet"].map((label, idx) => (
                    <div key={label} className={`group relative flex h-20 items-end overflow-hidden bg-gradient-to-br p-2 text-white ${idx === 0 ? "from-slate-800 to-indigo-700" : idx === 1 ? "from-rose-600 to-pink-700" : idx === 2 ? "from-emerald-700 to-teal-600" : "from-amber-600 to-orange-700"} ${r.class}`}>
                      <span className="text-[11px] font-extrabold transition group-hover:translate-x-0.5">{label} →</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {state.banners.enabled && state.banners.slots.home_vitrine_split.active && (
              <div onClick={() => onSelectPage("home")} className="cursor-pointer p-3">
                <div className={`grid overflow-hidden border border-slate-200 bg-slate-50 ${isMobile ? "grid-cols-1" : "grid-cols-2"} ${r.class}`}>
                  <div className="h-32 bg-gradient-to-br from-indigo-700 via-violet-700 to-slate-900" />
                  <div className="flex flex-col justify-center p-4">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-600">Destaque Editorial</span>
                    <h4 className="mt-1 text-sm font-extrabold text-slate-900">{escapeHtml(state.banners.slots.home_vitrine_split.title ?? "")}</h4>
                    <p className="mt-1 text-[10px] text-slate-600">{escapeHtml(state.banners.slots.home_vitrine_split.subtitle ?? "")}</p>
                    <button type="button" onClick={(e) => { e.stopPropagation(); onSelectPage("produto"); }} className="mt-2.5 self-start px-3 py-1.5 text-[10px] font-bold text-white ${r.btnClass}" style={{ backgroundColor: scheme?.primary }}>{escapeHtml(state.banners.slots.home_vitrine_split.ctaLabel ?? "")}</button>
                  </div>
                </div>
              </div>
            )}

            {state.modulosExtras.enabled && state.modulosExtras.showTestimonials && (
              <div onClick={() => onSelectPage("home")} className="cursor-pointer border-t border-slate-100 bg-slate-50 px-3 py-4">
                <h4 className="mb-2.5 text-center text-xs font-bold text-slate-900">Quem comprou, recomenda ⭐</h4>
                <div className={`grid gap-2 ${isMobile ? "grid-cols-1" : "grid-cols-3"}`}>
                  {TESTIMONIALS.map((t) => (
                    <div key={t.name} className="border border-slate-200 bg-white p-2.5">
                      <div className="mb-1 flex text-amber-400">{[...Array(5)].map((_, i) => (<span key={i} className="h-2.5 w-2.5 fill-amber-400">★</span>))}</div>
                      <p className="text-[10px] text-slate-600">“{escapeHtml(t.text)}”</p>
                      <p className="mt-1.5 text-[9px] font-bold text-slate-900">{t.name}<span className="font-normal text-slate-400"> • {t.city}</span></p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {state.modulosExtras.enabled && state.modulosExtras.showNewsletter && (
              <div className="px-3 py-5 text-center text-white" style={{ backgroundColor: scheme?.dark }}>
                <span className="mx-auto mb-1 h-5 w-5 text-emerald-400">✉</span>
                <h4 className="text-xs font-extrabold">Ganhe 10% OFF na primeira compra</h4>
                <p className="mt-0.5 text-[10px] opacity-80">Cadastre seu e-mail e receba o cupom <strong>PRIMEIRA10</strong>.</p>
                {newsletterDone ? (
                  <p className="mt-2.5 text-[11px] font-bold text-emerald-400">Cupom enviado! Use: PRIMEIRA10</p>
                ) : (
                  <div className="mx-auto mt-2.5 flex max-w-xs gap-1.5">
                    <input type="email" placeholder="seu@email.com" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} className="flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-slate-900 focus:outline-none" />
                    <button type="button" onClick={() => setNewsletterDone(true)} className={`px-3 py-1.5 text-[10px] font-bold text-white ${r.btnClass}`} style={{ backgroundColor: scheme?.primary }}>Quero</button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* CATEGORIA PAGE */}
        {activePage === "categoria" && (
          <div>
            {state.banners.enabled && state.banners.slots.category_top.active && (
              <div onClick={() => onSelectPage("categoria")} className="relative cursor-pointer bg-gradient-to-r from-slate-900 to-indigo-800 px-4 py-5 text-white">
                <p className="text-[10px] opacity-75">Início / Categorias / <strong>Calçados</strong></p>
                <h2 className="mt-1 text-base font-extrabold">{escapeHtml(state.banners.slots.category_top.title ?? "")}</h2>
                <p className="mt-0.5 text-[10px] opacity-85">{escapeHtml(state.banners.slots.category_top.subtitle ?? "")}</p>
              </div>
            )}
            <div className="p-3">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-600">{SAMPLE_PRODUCTS.length} produto(s) encontrado(s)</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slate-700">Filtros</button>
                  <select className="rounded-lg border border-slate-200 px-2 py-1 text-[10px]"><option>Mais relevantes</option><option>Menor preço</option><option>Maior preço</option></select>
                </div>
              </div>
              <div className={state.boxProduto.preset === "lista" ? "flex flex-col gap-2" : "grid grid-cols-2 gap-2.5"}>
                {SAMPLE_PRODUCTS.map((p) => (
                  <article key={p.id} className="border border-slate-200 rounded-lg p-2 bg-white">
                    <div className="h-24 bg-gradient-to-br {p.gradient} {r.class} mb-2" />
                    <h4 className="text-xs font-bold text-slate-900">{escapeHtml(p.name)}</h4>
                    <p className="text-[10px] font-bold text-emerald-700">{formatBRL(p.priceCents)}</p>
                    <button type="button" className="mt-1 w-full py-1 text-[10px] font-bold text-white bg-indigo-600 rounded ${r.btnClass}">Comprar</button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUTO (PDP) PAGE */}
        {activePage === "produto" && (
          <div onClick={() => onSelectPage("produto")} className="p-3 cursor-pointer">
            <SectionTagPreview label="PDP" partKey="paginaProduto" />
            {state.paginaProduto.showBreadcrumbs && (
              <div className="mb-2 text-[10px] text-slate-500">Início / Calçados / <span className="font-semibold text-slate-800">{DEFAULT_PRODUCT.name}</span></div>
            )}
            <div className={`grid gap-3 ${isMobile ? "grid-cols-1" : "grid-cols-2"}`}>
              <div>
                <div className={`relative h-48 w-full bg-gradient-to-br ${DEFAULT_PRODUCT.gradient} ${r.class}`}>
                  <span className="absolute left-2 top-2 rounded bg-rose-600 px-1.5 py-0.5 text-[9px] font-bold text-white">-18% OFF</span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {SAMPLE_PRODUCTS.map((p, idx) => (
                    <button key={p.id} type="button" onClick={(e) => { e.stopPropagation(); setPdpThumb(idx); }} className={`h-10 bg-gradient-to-br ${p.gradient} ${r.class} ${pdpThumb === idx ? "ring-2 ring-indigo-600 ring-offset-1" : "opacity-65"}`} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">{DEFAULT_PRODUCT.category}</span>
                <h2 className="text-base font-extrabold text-slate-900">{DEFAULT_PRODUCT.name}</h2>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-600">★ <strong>{DEFAULT_PRODUCT.rating}</strong> <span className="text-slate-400">({DEFAULT_PRODUCT.reviewsCount} avaliações)</span></div>
                <div className="mt-2">
                  <p className="text-xs text-slate-400 line-through">{formatBRL(DEFAULT_PRODUCT.compareAtCents)}</p>
                  <p className="text-xl font-extrabold text-emerald-700">{formatBRL(calcPix(DEFAULT_PRODUCT.priceCents))} <span className="text-xs font-semibold">no Pix</span></p>
                  <p className="text-[11px] text-slate-500">ou {calcInstallments(DEFAULT_PRODUCT.priceCents, state.checkout.maxInstallments).count} x de {formatBRL(calcInstallments(DEFAULT_PRODUCT.priceCents, state.checkout.maxInstallments).valueCents)} sem juros</p>
                </div>
                <div className="mt-2.5">
                  <div className="mb-1 flex items-center justify-between text-[10px]"><span className="font-semibold text-slate-700">Tamanho:</span></div>
                  <div className="flex flex-wrap gap-1.5">
                    {DEFAULT_PRODUCT.sizes.map((sz: string) => (
                      <button key={sz} type="button" onClick={(e) => { e.stopPropagation(); setPdpSize(sz); }} className={`min-w-[34px] border px-2 py-1 text-[11px] font-semibold ${r.class} ${pdpSize === sz ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 text-slate-700"}`}>{sz}</button>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="inline-flex items-center rounded-lg border border-slate-200">
                    <button type="button" onClick={(e) => { e.stopPropagation(); setPdpQty((q) => Math.max(1, q - 1)); }} className="p-2 text-slate-600">−</button>
                    <span className="px-2 text-xs font-bold">{pdpQty}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setPdpQty((q) => q + 1); }} className="p-2 text-slate-600">+</button>
                  </div>
                  <button type="button" onClick={(e) => { e.stopPropagation(); handleAddToCart(DEFAULT_PRODUCT, pdpQty, pdpSize); }} className="flex-1 py-2 text-xs font-bold text-white shadow ${r.btnClass}" style={{ backgroundColor: scheme?.primary }}>Adicionar ao carrinho</button>
                </div>
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
                  <p className="mb-1 text-[10px] font-bold text-slate-700">Simular frete e prazo</p>
                  <div className="flex gap-1.5">
                    <input type="text" maxLength={9} placeholder="00000-000" value={cepInput} onChange={(e) => setCepInput(e.target.value)} className="flex-1 rounded border border-slate-200 bg-white px-2 py-1 text-[11px]" />
                    <button type="button" onClick={handleSimulateShipping} className="rounded bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white">Calcular</button>
                  </div>
                  {shippingQuote && (
                    <div className="mt-2 space-y-1 text-[10px]">
                      {shippingQuote.map((q) => (
                        <div key={q.id} className="flex justify-between rounded bg-white px-2 py-1"><span><strong>{q.label}</strong> ({q.days})</span><span className="font-bold text-emerald-700">{formatBRL(q.priceCents)}</span></div>
                      ))}
                    </div>
                  )}
                </div>
                {state.banners.enabled && state.banners.slots.pdp_inline.active && (
                  <div className="mt-3 flex cursor-pointer items-center justify-between gap-2 border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] text-emerald-900 ${r.class}">
                    <span className="flex items-center gap-1.5 font-semibold">🛡 {escapeHtml(state.banners.slots.pdp_inline.title ?? "")}</span>
                  </div>
                )}
                {state.paginaProduto.showTabs && (
                  <div className="mt-4 border-t border-slate-200 pt-3">
                    <div className="flex gap-3 overflow-x-auto border-b border-slate-200 text-[11px] font-semibold">
                      {["descricao", "espec", "troca", "aval"].map((t) => (
                        <button key={t} type="button" onClick={(e) => { e.stopPropagation(); }} className={`whitespace-nowrap border-b-2 pb-1.5 ${pdpThumb === 0 ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500"}`}>{t === "descricao" ? "Descrição" : t === "espec" ? "Ficha Técnica" : t === "troca" ? "Garantia & Troca" : "Avaliações"}</button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-slate-600">Desenvolvido com tecnologia modular de alto retorno de energia, ideal para uso urbano diário.</p>
                  </div>
                )}
                {state.paginaProduto.showStickyBuyBar && isMobile && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-sm">
                    <div><p className="text-[10px] text-slate-500">No Pix</p><p className="text-xs font-extrabold text-emerald-700">{formatBRL(calcPix(DEFAULT_PRODUCT.priceCents))}</p></div>
                    <button type="button" onClick={(e) => { e.stopPropagation(); handleAddToCart(DEFAULT_PRODUCT, 1, pdpSize); }} className={`px-4 py-2 text-[11px] font-bold text-white ${r.btnClass}`} style={{ backgroundColor: scheme?.primary }}>Comprar agora</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CARRINHO PAGE */}
        {activePage === "carrinho" && (
          <div className="p-3">
            <h2 className="mb-2 text-sm font-bold text-slate-900">Seu Carrinho ({cartCount})</h2>
            <div className="mb-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <p className="text-[10px] font-semibold text-slate-700">{freeShippingRemaining === 0 ? "🎉 Parabéns! Você ganhou Frete Grátis!" : `Faltam ${formatBRL(freeShippingRemaining)} para Frete Grátis`}</p>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${freeShippingProgress}%` }} /></div>
            </div>
            <div className="space-y-2">
              {cartItems.map((item) => (
                <div key={item.product.id} className={`flex items-center justify-between gap-2 border border-slate-200 p-2 ${r.class}`}>
                  <div className="flex items-center gap-2"><div className={`h-12 w-12 bg-gradient-to-br ${item.product.gradient} ${r.class}`} /><div><p className="text-[11px] font-semibold">{escapeHtml(item.product.name)}</p><p className="text-[10px] text-slate-500">Tam: {item.selectedSize} • {formatBRL(item.product.priceCents)}</p></div></div>
                  <div className="flex items-center gap-1"><button type="button" onClick={() => updateCartQty(item.product.id, -1)} className="rounded border px-1.5 py-0.5 text-xs">−</button><span className="text-xs font-bold">{item.qty}</span><button type="button" onClick={() => updateCartQty(item.product.id, 1)} className="rounded border px-1.5 py-0.5 text-xs">+</button></div>
                </div>
              ))}
              {state.banners.enabled && state.banners.slots.cart_upsell.active && (
                <div onClick={() => onSelectPage("carrinho")} className={`flex cursor-pointer items-center justify-between gap-2 border border-dashed border-emerald-400 bg-emerald-50 p-2.5 ${r.class}`}>
                  <div><p className="text-[11px] font-bold text-emerald-900">{escapeHtml(state.banners.slots.cart_upsell.title ?? "")}</p><p className="text-[9px] text-emerald-700">{escapeHtml(state.banners.slots.cart_upsell.subtitle ?? "")}</p></div>
                  <button type="button" onClick={(e) => { e.stopPropagation(); setOrderBumpAdded((v) => !v); }} className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold text-white ${orderBumpAdded ? "bg-slate-800" : "bg-emerald-600"}`}>{orderBumpAdded ? "Remover" : "Adicionar"}</button>
                </div>
              )}
              <div className="flex gap-1.5">
                <input type="text" placeholder="Cupom (ex: NEXT10)" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]" />
                <button type="button" onClick={handleApplyCoupon} className="rounded-lg bg-slate-900 px-3 py-1.5 text-[10px] font-bold text-white">Aplicar</button>
              </div>
              {couponApplied && (<p className={`text-[10px] font-semibold ${couponApplied.error ? "text-rose-600" : "text-emerald-700"}`}>{couponApplied.error ? "Cupom inválido. Tente NEXT10." : `Cupom ${couponApplied.code} aplicado (${couponApplied.discountPercent}% OFF)!`}</p>)}
              <div className="space-y-1 rounded-xl bg-slate-50 p-3 text-xs">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatBRL(cartSubtotalCents)}</span></div>
                {couponDiscountCents > 0 && (<div className="flex justify-between text-emerald-700"><span>Cupom</span><span>-{formatBRL(couponDiscountCents)}</span></div>)}
                <div className="flex justify-between"><span>Frete</span><span>{shippingCostCents === 0 ? "Grátis" : formatBRL(shippingCostCents)}</span></div>
                <div className="flex justify-between border-t border-slate-200 pt-1.5 text-sm font-extrabold"><span>Total no Pix</span><span className="text-emerald-700">{formatBRL(cartTotalCents)}</span></div>
                <button type="button" onClick={() => onSelectPage("checkout")} className="mt-2 w-full py-2 font-bold text-white ${r.btnClass}" style={{ backgroundColor: scheme?.primary }}>Ir para o Checkout</button>
              </div>
            </div>
          </div>
        )}

        {/* CHECKOUT PAGE */}
        {activePage === "checkout" && (
          <div onClick={() => onSelectPage("checkout")} className="p-3 cursor-pointer">
            <SectionTagPreview label="Checkout" partKey="checkout" />
            <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-900">🔒 Checkout Seguro ({state.checkout.preset})</h2>
            <div className="mb-3 grid grid-cols-3 gap-1 text-center text-[10px] font-bold">
              {[
                { n: 1, label: "1. Dados" },
                { n: 2, label: "2. Entrega" },
                { n: 3, label: "3. Pagamento" },
              ].map((s) => (
                <button key={s.n} type="button" onClick={(e) => { e.stopPropagation(); }} className={`rounded-lg py-1.5 ${state.checkout.preset === "simples" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"}`}>{s.label}</button>
              ))}
            </div>
            <div className="space-y-3 text-xs">
              <div className={`space-y-2 border border-slate-200 p-3 ${r.class}`}>
                <p className="font-bold text-slate-800">Identificação rápida</p>
                <input type="email" placeholder="E-mail" className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-[11px]" />
                <div className="grid grid-cols-2 gap-1.5">
                  <input type="text" placeholder="CPF" className="rounded border border-slate-200 px-2.5 py-1.5 text-[11px]" />
                  <input type="text" placeholder="WhatsApp" className="rounded border border-slate-200 px-2.5 py-1.5 text-[11px]" />
                </div>
                <button type="button" className={`flex w-full items-center justify-center gap-1 py-2 text-[11px] font-bold text-white ${r.btnClass}`} style={{ backgroundColor: scheme?.primary }}>Continuar para entrega ›</button>
              </div>
            </div>
          </div>
        )}

        {/* RODAPÉ */}
        {state.rodape.enabled && (
          <div onClick={() => onSelectPage("home")} className={getOutline("rodape")}>
            <SectionTagPreview label="Rodapé" partKey="rodape" />
            <footer className="px-4 py-5 text-[10px]" style={{ backgroundColor: state.rodape.backgroundColor, color: state.rodape.textColor }}>
              {state.rodape.showLinks && (
                <div className={`mb-4 grid gap-3 text-left ${isMobile ? "grid-cols-2" : "grid-cols-4"}`}>
                  <div>
                    <p className="mb-1 font-bold text-white">{state.topo.storeName}</p>
                    <p className="opacity-70">Qualidade e design modular entregues em todo o Brasil.</p>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-white">Institucional</p>
                    <ul className="space-y-0.5 opacity-75"><li>Sobre nós</li><li>Política de troca</li><li>Privacidade</li></ul>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-white">Atendimento</p>
                    <p className="opacity-75">{state.rodape.contactEmail}</p>
                    <p className="opacity-75">Seg–Sex, 9h às 18h</p>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-white">Pagamento & SSL</p>
                    <div className="flex flex-wrap gap-1"><span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold">PIX</span><span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold">VISA</span><span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold">MASTER</span><span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">SSL</span></div>
                  </div>
                </div>
              )}
              <p className="border-t border-white/10 pt-3 text-center opacity-70">{state.rodape.legalText}</p>
            </footer>
          </div>
        )}

        {/* Floating WhatsApp */}
        {state.modulosExtras.enabled && state.modulosExtras.showFloatingWhatsapp && (
          <button type="button" aria-label="Falar no WhatsApp" className="absolute bottom-14 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-600/40 hover:bg-emerald-400">💬</button>
        )}

        {/* Mobile Bottom Bar */}
        {isMobile && state.mobile.enabled && state.mobile.fixedBottomBar && (
          <div onClick={() => onSelectPage("home")} className={`flex items-center justify-around border-t border-slate-200 bg-white px-2 py-2 text-slate-600 ${getOutline("mobile")}`}>
            <SectionTagPreview label="Mobile" partKey="mobile" />
            {[
              { id: "home", label: "Início" },
              { id: "categoria", label: "Categorias" },
              { id: "produto", label: "Produto" },
              { id: "carrinho", label: "Carrinho" },
            ].map((it) => (
              <button key={it.id} type="button" onClick={(e) => { e.stopPropagation(); onSelectPage(it.id); }} className={`flex flex-col items-center gap-0.5 ${activePage === it.id ? "text-indigo-600" : ""}`}>
                <span className="h-4 w-4">📱</span>
                {state.mobile.showLabels && <span className="text-[9px] font-medium">{it.label}</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SectionTagPreview({ label, partKey }: { label: string; partKey: string }) {
  return (
    <span className="absolute -top-2.5 left-2 flex h-5 items-center rounded-sm bg-indigo-600 px-1.5 py-0.5 text-[9px] font-bold text-white">{label}</span>
  );
}
