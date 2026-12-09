"use client";

import * as React from "react";
import { useCart } from "@/components/storefront/cart-context";
import type { PublicProduct } from "@/lib/queries/storefront";

export type NexaBannerSlide = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryText: string;
  secondaryHref: string;
  desktopImg: string;
  mobileImg: string;
};


type StoreInfo = {
  id?: string;
  name: string;
  logoUrl?: string | null;
  logoText?: string | null;
  whatsapp?: string | null;
  address?: string | null;
  minOrderCents?: number | null;
};

type HeroCtx = {
  slides?: Array<{
    image?: string;
    imageMobile?: string;
    title?: string;
    subtitle?: string;
    badge?: string;
    ctaLabel?: string;
    ctaHref?: string;
    link?: string;
  }>;
} | undefined;

const QUICK_QTY_SHORTCUTS = [10, 25, 50];
const DEFAULT_MIN_ORDER = 500.0;
const EXCURSION_FIXED_FEE = 50.0;

function formatBRL(val: number): string {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buildFallbackSlides(store: StoreInfo): NexaBannerSlide[] {
  const waHref = store.whatsapp
    ? `https://wa.me/${store.whatsapp.replace(/\D/g, "")}`
    : "#operacao-comercial";
  return [
    {
      id: "nx-slide-1",
      badge: "Nexa Atacado PRO • Vitrine Ativa",
      title: store.name || "Abasteca sua loja com alta margem e giro rapido",
      subtitle:
        "Grade aberta a partir de 1 unidade, atalhos rapidos de 10, 25 e 50 un e calculo transparente de lucro estimado.",
      ctaText: "Explorar Departamentos",
      ctaHref: "#dept-main",
      secondaryText: "Falar no WhatsApp",
      secondaryHref: waHref,
      desktopImg: "",
      mobileImg: "",
    },
    {
      id: "nx-slide-2",
      badge: "Mix de Lucro • Combos Inteligentes",
      title: "Monte seu Mix de Lucro combinando itens campeoes",
      subtitle:
        "Clique em Mix em qualquer produto para adicionar itens complementares com lucro estimado em tempo real.",
      ctaText: "Ver Catalogo",
      ctaHref: "#dept-main",
      secondaryText: "Como Funciona",
      secondaryHref: "#operacao-comercial",
      desktopImg: "",
      mobileImg: "",
    },
    {
      id: "nx-slide-3",
      badge: "Logistica & Reposicao Agil",
      title: "Retirada no balcao, onibus de excursao ou transportadora",
      subtitle:
        "Escolha a modalidade de entrega ideal no resumo do pedido com total previsibilidade de margem.",
      ctaText: "Ver Produtos",
      ctaHref: "#dept-main",
      secondaryText: "Operacao Comercial",
      secondaryHref: "#operacao-comercial",
      desktopImg: "",
      mobileImg: "",
    },
  ];
}

function buildFallbackDepartments(storeName: string) {
  const defs = [
    {
      key: "arabes",
      id: "dept-arabes",
      label: "Perfumes Arabes",
      subtitle: "Fragrancias orientais, 1 linha, originais, 30ml e miniaturas com alto giro.",
      accent: "#2563EB",
      icon: "perfume" as const,
      items: [
        ["AR-101", "Perfume Arabe 1 Linha Oud Imperial 100ml", 58, 149.9, "Giro Rapido", "giro"],
        ["AR-102", "Perfume Arabe Original Velvet Gold 100ml", 118, 249.9, "Original Lacrado", "reposicao"],
        ["AR-103", "Perfume Arabe 30ml Bolso Edicao Especial", 26, 69.9, "Alta Margem", "margem"],
        ["AR-104", "Miniatura Perfume Arabe 25ml Colecao Luxo", 19.5, 54.9, "Caixa Pronta", "caixa"],
      ],
    },
    {
      key: "cremes",
      id: "dept-cremes",
      label: "Cremes & Hidratantes",
      subtitle: "Hidratantes corporais perfumados de alta saida para revenda avulsa ou kits.",
      accent: "#059669",
      icon: "cream" as const,
      items: [
        ["CR-201", "Creme Hidratante Nutritivo 200g", 18, 49.9, "Giro Rapido", "giro"],
        ["CR-202", "Creme Baunilha & Ambar 200g", 19, 52.9, "Alta Margem", "margem"],
        ["CR-203", "Hidratante Corporal Flor do Oriente", 15.5, 42.9, "Reposicao", "reposicao"],
        ["CR-204", "Kit Creme + Hidratante Premium", 31, 79.9, "Caixa Pronta", "caixa"],
      ],
    },
    {
      key: "bodysplash",
      id: "dept-bodysplash",
      label: "Bodysplash",
      subtitle: "Bodysplashes 250ml com fragrancias doces, florais e frescas.",
      accent: "#0284C7",
      icon: "splash" as const,
      items: [
        ["BS-301", "Bodysplash Vanilla & Caramelo 250ml", 16.5, 44.9, "Giro Rapido", "giro"],
        ["BS-302", "Bodysplash Fresh Floral 250ml", 16, 42.9, "Alta Margem", "margem"],
        ["BS-303", "Bodysplash Pure Seduction 250ml", 68, 149.9, "Destaque", "reposicao"],
        ["BS-304", "Bodysplash Bare Vanilla 250ml", 69, 154.9, "Giro Rapido", "giro"],
      ],
    },
    {
      key: "smartwatches",
      id: "dept-smartwatches",
      label: "Smartwatches & Relogios",
      subtitle: "Relogios inteligentes e pulseiras com alta margem para lojistas.",
      accent: "#2563EB",
      icon: "watch" as const,
      items: [
        ["SW-401", "Smartwatch Ultra S9 49mm + 2 Pulseiras", 62, 159.9, "Giro Rapido", "giro"],
        ["SW-402", "Smartwatch AMOLED Slim Dourado", 66, 164.9, "Alta Margem", "margem"],
        ["SW-403", "Smartband Fit Esportiva", 34, 84.9, "Reposicao", "reposicao"],
        ["SW-404", "Kit Pulseiras Silicone Sortidas", 14, 39.9, "Alta Margem", "margem"],
      ],
    },
    {
      key: "eletronicos",
      id: "dept-eletronicos",
      label: "Eletronicos, Audio & Energia",
      subtitle: "Fones Bluetooth, caixas de som, carregadores turbo e cabos reforcados.",
      accent: "#4F46E5",
      icon: "audio" as const,
      items: [
        ["EL-501", "Fone Bluetooth TWS Visor LED", 44, 114.9, "Giro Rapido", "giro"],
        ["EL-502", "Caixa de Som Portatil Bass 20W", 79, 189.9, "Destaque", "giro"],
        ["EL-503", "Fonte Carregadora Turbo 35W USB-C", 27.5, 74.9, "Reposicao", "reposicao"],
        ["EL-504", "Cabo Reforcado Trancado 2m", 11, 32.9, "Alta Margem", "margem"],
      ],
    },
    {
      key: "utilidades",
      id: "dept-utilidades",
      label: "Variedades & Presentes",
      subtitle: `Itens de alta aceitacao selecionados pela ${storeName}.`,
      accent: "#0D9488",
      icon: "gadget" as const,
      items: [
        ["VR-601", "Mini Impressora Termica Portatil", 56, 139.9, "Giro Rapido", "giro"],
        ["VR-602", "Umidificador Luminaria LED 3D", 33, 84.9, "Alta Margem", "margem"],
        ["VR-603", "Tripe Bastao com Luz LED", 27, 69.9, "Reposicao", "reposicao"],
        ["VR-604", "Aspirador Portatil Sem Fio", 38, 94.9, "Giro Rapido", "giro"],
      ],
    },
  ];

  return defs.map((d) => ({
    key: d.key,
    id: d.id,
    label: d.label,
    subtitle: d.subtitle,
    accent: d.accent,
    icon: d.icon,
    products: d.items.map(([sku, name, cost, resale, badge, badgeStyle], idx) => ({
      id: `${d.key}-${idx + 1}`,
      sku: String(sku),
      name: String(name),
      baseCost: Number(cost),
      resale: Number(resale),
      badge: String(badge),
      badgeStyle: String(badgeStyle),
      imageUrl: "",
      icon: d.icon,
      accent: d.accent,
      desc: `${name} — Grade aberta com calculo automatico de margem e envio agil.`,
    })),
  }));
}

function ProductArtwork({
  imageUrl,
  name,
  icon = "perfume",
  accent = "#2563EB",
}: {
  imageUrl?: string | null;
  name: string;
  icon?: string;
  accent?: string;
}) {
  const [imgErr, setImgErr] = React.useState(false);
  if (imageUrl && !imgErr) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={name}
        onError={() => setImgErr(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    );
  }
  return (
    <svg viewBox="0 0 200 200" width="200" height="200" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="200" height="200" fill="#F1F5F9" />
      <circle cx="100" cy="100" r="70" fill="#E2E8F0" opacity="0.65" />
      {icon === "cream" || icon === "splash" ? (
        <>
          <rect x="68" y="56" width="64" height="104" rx="18" fill="#0F172A" stroke={accent} strokeWidth="4" />
          <circle cx="100" cy="108" r="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
        </>
      ) : icon === "watch" ? (
        <>
          <rect x="78" y="36" width="44" height="128" rx="14" fill="#1E293B" />
          <rect x="64" y="60" width="72" height="80" rx="18" fill="#0F172A" stroke={accent} strokeWidth="4" />
          <path d="M88 100h24M100 86v14" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <rect x="86" y="42" width="28" height="18" rx="4" fill="#38BDF8" />
          <rect x="66" y="62" width="68" height="94" rx="18" fill="#0F172A" stroke={accent} strokeWidth="4" />
          <rect x="76" y="84" width="48" height="42" rx="8" fill="#1E293B" stroke="#93C5FD" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

type CategoryItem = { id: string; name: string; slug?: string; [key: string]: unknown };

export function NexaAtacadoProTheme({
  store,
  categories,
  products,
  hero,
}: {
  store: StoreInfo;
  categories: CategoryItem[];
  products: PublicProduct[];
  hero?: HeroCtx;
}) {
  const { add, count, subtotal } = useCart();

  const minOrder = store.minOrderCents && store.minOrderCents > 0 ? store.minOrderCents / 100 : DEFAULT_MIN_ORDER;
  const waPhone = (store.whatsapp || "5511999999999").replace(/\D/g, "") || "5511999999999";

  const initialSlides = React.useMemo<NexaBannerSlide[]>(() => {
    const raw = hero?.slides?.filter((s) => s && (s.image || s.title));
    if (raw && raw.length > 0) {
      return raw.map((s, idx) => ({
        id: `live-banner-${idx}`,
        badge: s.badge || `${store.name} • Destaque Oficial`,
        title: s.title || store.name,
        subtitle:
          s.subtitle ||
          "Grade aberta a partir de 1 unidade, atalhos rapidos de 10, 25 e 50 un e calculo de lucro estimado.",
        ctaText: s.ctaLabel || "Explorar Catalogo",
        ctaHref: s.ctaHref || s.link || "#dept-main",
        secondaryText: "Como Funciona",
        secondaryHref: "#operacao-comercial",
        desktopImg: s.image || "",
        mobileImg: s.imageMobile || s.image || "",
      }));
    }
    return buildFallbackSlides(store);
  }, [hero, store]);

  const [slides, setSlides] = React.useState<NexaBannerSlide[]>(initialSlides);
  React.useEffect(() => {
    setSlides(initialSlides);
    setSlideIdx(0);
  }, [initialSlides]);

  const [logoUrl, setLogoUrl] = React.useState<string>(store.logoUrl || "");
  const [logoHeight, setLogoHeight] = React.useState<number>(38);
  const [cmsOpen, setCmsOpen] = React.useState<boolean>(false);

  const [slideIdx, setSlideIdx] = React.useState<number>(0);
  const [heroPaused, setHeroPaused] = React.useState<boolean>(false);
  const [heroProgress, setHeroProgress] = React.useState<number>(0);
  const [spotlight, setSpotlight] = React.useState<{ x: number; y: number }>({ x: 80, y: 20 });

  const departments = React.useMemo(() => {
    if (products && products.length > 0) {
      const grouped = new Map<string, typeof products>();
      for (const p of products) {
        const key = p.categoryId || p.categoryName || "geral";
        const arr = grouped.get(key) ?? [];
        arr.push(p);
        grouped.set(key, arr);
      }

      if (categories && categories.length > 0) {
        const list = categories
          .map((cat, idx) => {
            const items = grouped.get(cat.id) ?? grouped.get(cat.name) ?? [];
            return {
              key: cat.slug || cat.id,
              id: `dept-${cat.slug || idx}`,
              label: cat.name,
              subtitle: `Selecao real de ${cat.name} com grade aberta e margem calculada.`,
              accent: idx % 2 === 0 ? "#2563EB" : "#059669",
              icon: (["perfume", "cream", "splash", "watch", "audio", "gadget"][idx % 6] || "perfume") as
                | "perfume"
                | "cream"
                | "splash"
                | "watch"
                | "audio"
                | "gadget",
              products: items.map((item, pIdx) => {
                const cost = Math.max(1, item.priceCents / 100);
                const resale = Number((cost * 2.25).toFixed(2));
                const badges = ["Giro Rapido", "Alta Margem", "Reposicao", "Destaque"];
                const styles = ["giro", "margem", "reposicao", "caixa"];
                return {
                  id: item.id,
                  sku: item.slug.slice(0, 8).toUpperCase() || `NX-${pIdx + 1}`,
                  name: item.name,
                  baseCost: cost,
                  resale,
                  badge: badges[pIdx % badges.length]!,
                  badgeStyle: styles[pIdx % styles.length]!,
                  imageUrl: item.images?.[0] || "",
                  icon: (["perfume", "cream", "splash", "watch", "audio", "gadget"][idx % 6] || "perfume") as
                    | "perfume"
                    | "cream"
                    | "splash"
                    | "watch"
                    | "audio"
                    | "gadget",
                  desc: item.name,
                };
              }),
            };
          })
          .filter((d) => d.products.length > 0);

        if (list.length > 0) return list;
      }

      return [
        {
          key: "catalogo",
          id: "dept-main",
          label: "Catalogo Completo",
          subtitle: `Produtos reais da ${store.name} com atalhos rapidos de quantidade.`,
          accent: "#2563EB",
          icon: "perfume" as const,
          products: products.map((item, pIdx) => {
            const cost = Math.max(1, item.priceCents / 100);
            return {
              id: item.id,
              sku: item.slug.slice(0, 8).toUpperCase() || `NX-${pIdx + 1}`,
              name: item.name,
              baseCost: cost,
              resale: Number((cost * 2.25).toFixed(2)),
              badge: pIdx % 2 === 0 ? "Giro Rapido" : "Alta Margem",
              badgeStyle: pIdx % 2 === 0 ? "giro" : "margem",
              imageUrl: item.images?.[0] || "",
              icon: "perfume" as const,
              desc: item.name,
            };
          }),
        },
      ];
    }
    return buildFallbackDepartments(store.name);
  }, [categories, products, store.name]);

  const [viewMode, setViewMode] = React.useState<Record<string, "grid" | "carousel">>({});
  const [carouselPaused, setCarouselPaused] = React.useState<Record<string, boolean>>({});
  const [selectedQtyShortcut, setSelectedQtyShortcut] = React.useState<Record<string, number>>({});
  const [addedFeedback, setAddedFeedback] = React.useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState<boolean>(false);

  const [pdpProdId, setPdpProdId] = React.useState<string | null>(null);
  const [pdpQty, setPdpQty] = React.useState<number>(1);
  const [pdpAddons, setPdpAddons] = React.useState<Record<string, number>>({});
  const [cartDrawerOpen, setCartDrawerOpen] = React.useState<boolean>(false);
  const [deliveryMethod, setDeliveryMethod] = React.useState<"excursao" | "retirada" | "transportadora">("excursao");

  const allFlatProducts = React.useMemo(
    () => departments.flatMap((d) => d.products),
    [departments],
  );

  const findProduct = React.useCallback(
    (id: string | null) => allFlatProducts.find((p) => p.id === id) ?? allFlatProducts[0],
    [allFlatProducts],
  );

  React.useEffect(() => {
    if (heroPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setHeroProgress((prev) => {
        if (prev >= 100) {
          setSlideIdx((s) => (s + 1) % slides.length);
          return 0;
        }
        return prev + 2;
      });
    }, 110);
    return () => clearInterval(interval);
  }, [heroPaused, slides.length]);

  function handleQuickAdd(prod: (typeof allFlatProducts)[number]) {
    const qty = selectedQtyShortcut[prod.id] || 1;
    add({
      productId: prod.id,
      name: prod.name,
      label: prod.sku,
      unitPriceCents: Math.round(prod.baseCost * 100),
      quantity: qty,
      images: prod.imageUrl ? [prod.imageUrl] : [],
      max: 9999,
    });
    setAddedFeedback((prev) => ({ ...prev, [prod.id]: qty }));
    setTimeout(() => {
      setAddedFeedback((prev) => {
        const copy = { ...prev };
        delete copy[prod.id];
        return copy;
      });
    }, 900);
  }

  function openPdpModal(prodId: string) {
    setPdpProdId(prodId);
    setPdpQty(selectedQtyShortcut[prodId] || 1);
    setPdpAddons({});
  }

  const activeSlide = slides[slideIdx] ?? slides[0]!;
  const q = searchQuery.trim().toLowerCase();

  const liveSubtotalBrl = subtotal / 100;
  const liveProfitEst = Math.max(0, liveSubtotalBrl * 1.25);
  const excursionFee = count > 0 && deliveryMethod === "excursao" ? EXCURSION_FIXED_FEE : 0;
  const grandTotalBrl = liveSubtotalBrl + excursionFee;
  const missingMin = Math.max(0, minOrder - liveSubtotalBrl);
  const minPct = Math.min(100, Math.round((liveSubtotalBrl / minOrder) * 100));

  const pdpProd = pdpProdId ? findProduct(pdpProdId) : null;
  const pdpSuggestions = pdpProd
    ? allFlatProducts.filter((p) => p.id !== pdpProd.id).slice(0, 4)
    : [];

  const pdpSummary = React.useMemo(() => {
    if (!pdpProd) {
      return { mainCost: 0, extraCost: 0, combinedCost: 0, combinedResale: 0, netProfit: 0, totalUnits: 1 };
    }
    const mainCost = pdpProd.baseCost * pdpQty;
    const mainResale = pdpProd.resale * pdpQty;
    let extraCost = 0;
    let extraResale = 0;
    let extraUnits = 0;
    Object.entries(pdpAddons).forEach(([id, aq]) => {
      if (aq > 0) {
        const ap = findProduct(id);
        if (!ap) return;
        extraCost += ap.baseCost * aq;
        extraResale += ap.resale * aq;
        extraUnits += aq;
      }
    });
    const combinedCost = mainCost + extraCost;
    const combinedResale = mainResale + extraResale;
    return {
      mainCost,
      extraCost,
      combinedCost,
      combinedResale,
      netProfit: Math.max(0, combinedResale - combinedCost),
      totalUnits: pdpQty + extraUnits,
    };
  }, [pdpProd, pdpQty, pdpAddons, findProduct]);

  return (
    <div id="topo" className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0B0F17]/95 text-slate-100 backdrop-blur-md">
        <div className="border-b border-sky-400/15 bg-[#050811] text-[11px] font-semibold text-slate-300">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-1.5 sm:px-6">
            <div className="inline-flex shrink-0 items-center gap-1.5 font-bold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>NEXA ATACADO PRO</span>
            </div>
            <div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-slate-300">
              <span>
                <strong className="text-sky-300">GRADE ABERTA B2B &amp; VAREJO:</strong> A partir de 1 un • Atalhos 10, 25 e 50 un • Mix de Lucro
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCmsOpen(true)}
              className="shrink-0 rounded-full border border-slate-600 bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-sky-300 hover:bg-slate-700"
            >
              Logo &amp; Banners
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-3 pt-2.5 pb-1.5 sm:px-6">
          <div className="flex items-center justify-between gap-2.5">
            <a href="#topo" className="inline-flex shrink-0 items-center gap-2.5 no-underline">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt={store.name}
                  style={{ height: `${logoHeight}px` }}
                  className="w-auto max-w-[185px] object-contain"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-sm font-black text-slate-950">
                  NX
                </span>
              )}
              <div className="flex flex-col leading-none">
                <span className="text-sm font-black tracking-wide text-white">{store.name}</span>
                <span className="mt-0.5 text-[9px] font-extrabold tracking-widest text-sky-300 uppercase">
                  ATACADO &amp; VAREJO PRO
                </span>
              </div>
            </a>

            <div className="mx-2 hidden max-w-md flex-1 sm:flex">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar produto, categoria ou SKU..."
                className="h-10 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileSearchOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-xs font-bold text-slate-200 sm:hidden"
                aria-label="Buscar"
              >
                Busca
              </button>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className="flex h-10 items-center gap-2 rounded-xl bg-emerald-500 px-3.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
              >
                <span>Meu Pedido</span>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-slate-950 px-1.5 text-[11px] font-extrabold text-white">
                  {count}
                </span>
              </button>
            </div>
          </div>

          {mobileSearchOpen ? (
            <div className="pt-2 sm:hidden">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar produto ou categoria..."
                className="h-10 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none"
              />
            </div>
          ) : null}

          <nav className="mt-2 flex items-center gap-1.5 overflow-x-auto pb-1.5 text-xs" aria-label="Departamentos">
            {departments.map((d, i) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold no-underline transition ${
                  i === 0
                    ? "border-sky-400 bg-sky-400 text-slate-950"
                    : "border-slate-800 bg-slate-900/90 text-slate-300 hover:border-sky-400/60 hover:text-white"
                }`}
              >
                {d.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setSpotlight({
            x: Math.round(((e.clientX - r.left) / Math.max(1, r.width)) * 100),
            y: Math.round(((e.clientY - r.top) / Math.max(1, r.height)) * 100),
          });
        }}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        style={{
          backgroundImage: `radial-gradient(820px 420px at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.2), transparent 62%), linear-gradient(165deg, #060A13 0%, #0D1628 55%, #09101E 100%)`,
        }}
        className="border-b border-slate-800 py-5 text-white sm:py-7"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B1222]/85 p-4 shadow-2xl sm:p-6">
            {activeSlide.desktopImg ? (
              <div className="relative aspect-[4/3] max-h-[420px] w-full overflow-hidden rounded-xl bg-slate-950 sm:aspect-[16/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSlide.desktopImg}
                  alt={activeSlide.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-r from-[#060A13]/90 via-[#060A13]/55 to-transparent p-4 sm:justify-center sm:p-8">
                  <div className="max-w-xl space-y-2.5">
                    <span className="inline-block rounded-full border border-sky-300/40 bg-blue-500/20 px-3 py-1 text-[11px] font-bold text-sky-200">
                      {activeSlide.badge}
                    </span>
                    <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {activeSlide.title}
                    </h1>
                    <p className="text-xs text-slate-200 sm:text-sm">{activeSlide.subtitle}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={activeSlide.ctaHref}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-blue-600 px-4 text-xs font-extrabold text-white no-underline hover:bg-blue-500"
                      >
                        {activeSlide.ctaText}
                      </a>
                      {activeSlide.secondaryText ? (
                        <a
                          href={activeSlide.secondaryHref}
                          className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-600 bg-slate-900/90 px-4 text-xs font-bold text-white no-underline hover:bg-slate-800"
                        >
                          {activeSlide.secondaryText}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  <span className="inline-block rounded-full border border-sky-400/40 bg-blue-500/20 px-3 py-1 text-[11px] font-bold text-sky-200">
                    {activeSlide.badge}
                  </span>
                  <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {activeSlide.title}
                  </h1>
                  <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {activeSlide.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={activeSlide.ctaHref}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-blue-600 px-4 text-xs font-extrabold text-white no-underline shadow-lg hover:bg-blue-500"
                    >
                      {activeSlide.ctaText}
                    </a>
                    {activeSlide.secondaryText ? (
                      <a
                        href={activeSlide.secondaryHref}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 text-xs font-bold text-white no-underline hover:bg-slate-800"
                      >
                        {activeSlide.secondaryText}
                      </a>
                    ) : null}
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-slate-700/90 bg-slate-950 p-5 shadow-2xl">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-900 p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-400">Grade Aberta</div>
                        <div className="mt-1 text-base font-extrabold text-white">A partir de 1 un</div>
                      </div>
                      <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/50 p-3.5">
                        <div className="text-[10px] font-bold uppercase text-emerald-300">Margem Estimada</div>
                        <div className="mt-1 text-base font-extrabold text-emerald-400">+125% Revenda</div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-xl bg-slate-900 px-3.5 py-2.5 text-center text-xs font-extrabold text-sky-300">
                      ATALHOS RAPIDOS: 10 UN • 25 UN • 50 UN
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex max-w-md flex-1 items-center gap-2">
              {slides.map((sl, i) => (
                <button
                  key={sl.id}
                  type="button"
                  onClick={() => {
                    setSlideIdx(i);
                    setHeroProgress(0);
                  }}
                  aria-label={`Slide ${i + 1}`}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-100"
                    style={{
                      width: i < slideIdx ? "100%" : i === slideIdx ? `${heroProgress}%` : "0%",
                    }}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSlideIdx((s) => (s - 1 + slides.length) % slides.length);
                  setHeroProgress(0);
                }}
                className="h-8 w-8 rounded-lg border border-slate-700 bg-slate-900 text-xs font-extrabold text-white hover:bg-slate-800"
              >
                &lt;-
              </button>
              <button
                type="button"
                onClick={() => setHeroPaused((p) => !p)}
                className="h-8 rounded-lg border border-slate-700 bg-slate-900 px-2.5 text-[11px] font-bold text-slate-300"
              >
                {heroPaused ? "Play" : "Pausa"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSlideIdx((s) => (s + 1) % slides.length);
                  setHeroProgress(0);
                }}
                className="h-8 w-8 rounded-lg border border-slate-700 bg-slate-900 text-xs font-extrabold text-white hover:bg-slate-800"
              >
                -&gt;
              </button>
              <button
                type="button"
                onClick={() => setCmsOpen(true)}
                className="h-8 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 text-[11px] font-bold text-sky-300 hover:bg-sky-500/25"
              >
                Trocar Banners
              </button>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Grade Aberta</div>
              <div className="text-xs font-extrabold text-white">A partir de 1 un</div>
              <div className="text-[11px] text-slate-400">Avulso ou atalhos de 10, 25 e 50 un.</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">Lucro Transparente</div>
              <div className="text-xs font-extrabold text-white">Calculo por Peca</div>
              <div className="text-[11px] text-slate-400">Revenda sugerida e margem estimada.</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Mix de Lucro</div>
              <div className="text-xs font-extrabold text-white">Pedido Combinado</div>
              <div className="text-[11px] text-slate-400">Combine itens no modal em 1 clique.</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">Banners Nativos</div>
              <div className="text-xs font-extrabold text-white">Desktop &amp; Mobile</div>
              <div className="text-[11px] text-slate-400">Sincronizado com o painel da loja.</div>
            </div>
          </div>
        </div>
      </section>

      {q ? (
        <div className="border-b border-slate-200 bg-white py-2.5">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 text-xs sm:px-6">
            <span className="font-semibold text-slate-700">Filtrando catalogo por &ldquo;{searchQuery}&rdquo;</span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="rounded-lg bg-slate-100 px-3 py-1.5 font-bold text-slate-800 hover:bg-slate-200"
            >
              Limpar busca
            </button>
          </div>
        </div>
      ) : null}

      <div id="dept-main">
        {departments.map((dept, dIdx) => {
          const filtered = q
            ? dept.products.filter(
                (p) =>
                  p.name.toLowerCase().includes(q) ||
                  p.sku.toLowerCase().includes(q) ||
                  dept.label.toLowerCase().includes(q),
              )
            : dept.products;

          if (q && filtered.length === 0) return null;

          const mode = viewMode[dept.key] || "grid";
          const isPaused = !!carouselPaused[dept.key];

          const renderCard = (prod: (typeof dept.products)[number], keySuffix: string) => {
            const shortcut = selectedQtyShortcut[prod.id] || null;
            const activeQty = shortcut || 1;
            const lineCost = Number((prod.baseCost * activeQty).toFixed(2));
            const profitPerUnit = Number((prod.resale - prod.baseCost).toFixed(2));
            const marginPct = Math.max(5, Math.round((profitPerUnit / Math.max(0.01, prod.baseCost)) * 100));
            const justAdded = addedFeedback[prod.id];

            return (
              <article
                key={`${prod.id}-${keySuffix}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div
                    onClick={() => openPdpModal(prod.id)}
                    className="relative aspect-square w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-100"
                  >
                    <span className="absolute top-2 left-2 z-10 rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {prod.badge}
                    </span>
                    <ProductArtwork
                      imageUrl={prod.imageUrl}
                      name={prod.name}
                      icon={prod.icon}
                      accent={dept.accent}
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-3">
                  <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-slate-500">
                    <span>SKU {prod.sku}</span>
                    <span className="truncate">{dept.label}</span>
                  </div>

                  <h3
                    onClick={() => openPdpModal(prod.id)}
                    className="line-clamp-2 min-h-[34px] cursor-pointer text-xs font-bold leading-snug text-slate-900 group-hover:text-blue-700 sm:text-sm"
                  >
                    {prod.name}
                  </h3>

                  <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-sm font-extrabold tabular-nums text-slate-900 sm:text-base">
                        {formatBRL(prod.baseCost)}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500">por un.</span>
                    </div>
                    <div className="flex items-center justify-between text-[10.5px] text-slate-600">
                      <span>Revenda sug.:</span>
                      <strong className="text-slate-900">{formatBRL(prod.resale)}</strong>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      <span>Lucro: +{formatBRL(profitPerUnit)}/un</span>
                      <span>+{marginPct}%</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
                      <span>{shortcut ? `Qtd. rapida: ${formatBRL(lineCost)}` : "Qtd. rapida (sem desconto):"}</span>
                      {shortcut ? (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedQtyShortcut((prev) => {
                              const c = { ...prev };
                              delete c[prod.id];
                              return c;
                            })
                          }
                          className="font-bold text-blue-700 underline"
                        >
                          1 un
                        </button>
                      ) : (
                        <span>1 un padrao</span>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {QUICK_QTY_SHORTCUTS.map((qOpt) => {
                        const active = shortcut === qOpt;
                        return (
                          <button
                            key={qOpt}
                            type="button"
                            onClick={() =>
                              setSelectedQtyShortcut((prev) => {
                                const c = { ...prev };
                                if (c[prod.id] === qOpt) delete c[prod.id];
                                else c[prod.id] = qOpt;
                                return c;
                              })
                            }
                            className={`min-h-[28px] rounded-lg border text-[10px] font-bold transition ${
                              active
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-white text-slate-700 hover:border-slate-900"
                            }`}
                          >
                            {qOpt} un
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-auto flex gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(prod)}
                      className={`min-h-[38px] flex-1 rounded-xl px-2 text-[11px] font-bold text-white transition ${
                        justAdded ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"
                      }`}
                    >
                      {justAdded ? `Adicionado (${justAdded} un)` : `Adicionar (${activeQty} un)`}
                    </button>
                    {keySuffix !== "dup" ? (
                      <button
                        type="button"
                        onClick={() => openPdpModal(prod.id)}
                        className="min-h-[38px] rounded-xl border border-slate-300 bg-white px-2.5 text-[11px] font-bold text-slate-800 hover:bg-slate-100"
                      >
                        Mix
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          };

          return (
            <section key={dept.id} id={dept.id} className="border-b border-slate-200 py-7 sm:py-9">
              <div className="mx-auto max-w-7xl px-3 sm:px-6">
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                      Departamento • {filtered.length} itens
                    </div>
                    <h2 className="mt-0.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      {dept.label}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600">{dept.subtitle}</p>
                  </div>

                  {!q ? (
                    <div className="flex items-center gap-1.5 self-start sm:self-end">
                      <div className="inline-flex rounded-xl border border-slate-300 bg-slate-200/80 p-0.5">
                        <button
                          type="button"
                          onClick={() => setViewMode((m) => ({ ...m, [dept.key]: "grid" }))}
                          className={`min-h-[32px] rounded-lg px-3 text-xs font-bold ${
                            mode === "grid" ? "bg-slate-900 text-white" : "text-slate-700"
                          }`}
                        >
                          Grade Fixa
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode((m) => ({ ...m, [dept.key]: "carousel" }))}
                          className={`min-h-[32px] rounded-lg px-3 text-xs font-bold ${
                            mode === "carousel" ? "bg-slate-900 text-white" : "text-slate-700"
                          }`}
                        >
                          Carrossel
                        </button>
                      </div>
                      {mode === "carousel" ? (
                        <button
                          type="button"
                          onClick={() => setCarouselPaused((p) => ({ ...p, [dept.key]: !p[dept.key] }))}
                          className="min-h-[34px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800"
                        >
                          {isPaused ? "Retomar" : "Pausar"}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {mode === "carousel" && !q ? (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {filtered.map((p, i) => (
                      <div key={`${p.id}-${dIdx}-${i}`} className="w-[180px] shrink-0 sm:w-[250px]">
                        {renderCard(p, `car-${i}`)}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                    {filtered.map((p) => renderCard(p, "grid"))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section id="operacao-comercial" className="bg-slate-50 py-10 text-slate-900">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Como funciona o pedido na {store.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {store.address
                    ? `Unidade / Endereco: ${store.address}. `
                    : "Vitrine configurada para compras avulsas ou em lote com transparencia de margem. "}
                  Adicione 1 unidade ou utilize os atalhos de 10, 25 e 50 unidades para agilizar o carrinho.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-extrabold text-blue-700">1. Grade Aberta</div>
                    <div className="mt-1 text-[11px] text-slate-600">A partir de 1 unidade.</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-extrabold text-blue-700">2. Margem Real</div>
                    <div className="mt-1 text-[11px] text-slate-600">Lucro por peca calculado.</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-extrabold text-blue-700">3. Mix de Lucro</div>
                    <div className="mt-1 text-[11px] text-slate-600">Combos no modal do item.</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-extrabold text-blue-700">4. Envio &amp; Retirada</div>
                    <div className="mt-1 text-[11px] text-slate-600">Excursao, balcao ou frete.</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-5">
                <h3 className="text-sm font-extrabold text-slate-900">Fechamento Rapido</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Revise suas unidades, escolha a modalidade de entrega e envie ou finalize seu pedido.
                </p>
                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(true)}
                  className="mt-4 flex min-h-[42px] w-full items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-500"
                >
                  Abrir Resumo do Pedido ({count} un)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {count > 0 ? (
        <div className="fixed bottom-4 left-1/2 z-40 flex w-[min(920px,calc(100%-24px))] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-slate-700 bg-slate-950/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Lote Selecionado</div>
              <div className="text-xs font-extrabold tabular-nums sm:text-sm">
                {count} un • <span className="text-sky-300">{formatBRL(liveSubtotalBrl)}</span>
              </div>
            </div>
            <div className="hidden border-l border-slate-800 pl-4 sm:block">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Lucro Estimado</div>
              <div className="text-xs font-extrabold tabular-nums text-emerald-400 sm:text-sm">
                +{formatBRL(liveProfitEst)}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="h-10 shrink-0 rounded-xl bg-emerald-500 px-4 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
          >
            Revisar Pedido
          </button>
        </div>
      ) : null}

      {pdpProd ? (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setPdpProdId(null);
          }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-sm md:items-center md:p-5"
        >
          <div className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl md:rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-800">
                  {pdpProd.badge}
                </span>
                <span className="text-xs font-semibold text-slate-500">SKU {pdpProd.sku}</span>
              </div>
              <button
                type="button"
                onClick={() => setPdpProdId(null)}
                className="h-9 w-9 rounded-xl bg-slate-100 font-extrabold text-slate-800 hover:bg-slate-200"
              >
                X
              </button>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-4 sm:p-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <div className="aspect-square max-h-[240px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <ProductArtwork imageUrl={pdpProd.imageUrl} name={pdpProd.name} icon={pdpProd.icon} />
                </div>
                <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">{pdpProd.name}</h2>
                <p className="text-xs text-slate-600">{pdpProd.desc}</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <div className="text-[10px] text-slate-500">Unitario</div>
                    <div className="text-xs font-extrabold text-slate-900">{formatBRL(pdpProd.baseCost)}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <div className="text-[10px] text-slate-500">Revenda Sug.</div>
                    <div className="text-xs font-extrabold text-slate-900">{formatBRL(pdpProd.resale)}</div>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
                    <div className="text-[10px] text-emerald-800">Lucro/un</div>
                    <div className="text-xs font-extrabold text-emerald-700">
                      +{formatBRL(Math.max(0, pdpProd.resale - pdpProd.baseCost))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold text-slate-800">Quantidade:</span>
                  <div className="inline-flex items-center rounded-xl border border-slate-300">
                    <button
                      type="button"
                      onClick={() => setPdpQty((q) => Math.max(1, q - 1))}
                      className="h-9 w-9 font-extrabold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-extrabold">{pdpQty} un</span>
                    <button
                      type="button"
                      onClick={() => setPdpQty((q) => q + 1)}
                      className="h-9 w-9 font-extrabold"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 10, 25, 50].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPdpQty(opt)}
                      className={`min-h-[32px] rounded-lg border text-[11px] font-bold ${
                        pdpQty === opt ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 text-slate-700"
                      }`}
                    >
                      {opt} un
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7">
                <div>
                  <div className="mb-3 flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-800">
                        Monte o Mix de Lucro
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-slate-900">
                        Combine itens complementares
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next: Record<string, number> = {};
                        pdpSuggestions.forEach((s) => {
                          next[s.id] = 5;
                        });
                        setPdpAddons(next);
                      }}
                      className="rounded-xl bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white"
                    >
                      Marcar Mix Sugerido
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {pdpSuggestions.map((ap) => {
                      const aq = pdpAddons[ap.id] || 0;
                      return (
                        <div
                          key={ap.id}
                          className={`rounded-xl border p-2.5 ${
                            aq > 0 ? "border-emerald-500 bg-emerald-50/70" : "border-slate-200 bg-white"
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <input
                              type="checkbox"
                              checked={aq > 0}
                              onChange={(e) =>
                                setPdpAddons((prev) => {
                                  const c = { ...prev };
                                  if (e.target.checked) c[ap.id] = 5;
                                  else delete c[ap.id];
                                  return c;
                                })
                              }
                              className="mt-1 h-4 w-4 accent-emerald-600"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-xs font-bold text-slate-900">{ap.name}</div>
                              <div className="mt-0.5 text-[11px] text-slate-600">
                                {formatBRL(ap.baseCost)}/un • Revenda {formatBRL(ap.resale)}
                              </div>
                              <div className="mt-1 flex gap-1">
                                {[1, 5, 10].map((qOpt) => (
                                  <button
                                    key={qOpt}
                                    type="button"
                                    onClick={() => setPdpAddons((prev) => ({ ...prev, [ap.id]: qOpt }))}
                                    className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                                      aq === qOpt
                                        ? "border-emerald-600 bg-emerald-600 text-white"
                                        : "border-slate-300 bg-white text-slate-700"
                                    }`}
                                  >
                                    {qOpt} un
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 rounded-xl bg-slate-900 p-3.5 text-white">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-[10px] text-slate-400">Itens Extras</div>
                      <div className="text-xs font-extrabold sm:text-sm">{formatBRL(pdpSummary.extraCost)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Revenda Estimada</div>
                      <div className="text-xs font-extrabold text-sky-300 sm:text-sm">
                        {formatBRL(pdpSummary.combinedResale)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-emerald-300">+ Lucro Estimado</div>
                      <div className="text-xs font-extrabold text-emerald-400 sm:text-sm">
                        +{formatBRL(pdpSummary.netProfit)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      add({
                        productId: pdpProd.id,
                        name: pdpProd.name,
                        label: pdpProd.sku,
                        unitPriceCents: Math.round(pdpProd.baseCost * 100),
                        quantity: pdpQty,
                        images: pdpProd.imageUrl ? [pdpProd.imageUrl] : [],
                        max: 9999,
                      });
                      Object.entries(pdpAddons).forEach(([id, aq]) => {
                        if (aq > 0) {
                          const ap = findProduct(id);
                          if (!ap) return;
                          add({
                            productId: ap.id,
                            name: ap.name,
                            label: ap.sku,
                            unitPriceCents: Math.round(ap.baseCost * 100),
                            quantity: aq,
                            images: ap.imageUrl ? [ap.imageUrl] : [],
                            max: 9999,
                          });
                        }
                      });
                      setPdpProdId(null);
                      setCartDrawerOpen(true);
                    }}
                    className="min-h-[42px] w-full rounded-xl bg-emerald-500 px-4 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 sm:text-sm"
                  >
                    Adicionar ao Pedido ({pdpSummary.totalUnits} un • {formatBRL(pdpSummary.combinedCost)})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {cartDrawerOpen ? (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartDrawerOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
        >
          <aside className="flex h-dvh w-full max-w-md flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between bg-slate-950 px-4 py-3.5 text-white">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">Nexa Atacado PRO</div>
                <h2 className="text-base font-extrabold">Resumo do Pedido ({count} un)</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="h-9 w-9 rounded-xl bg-slate-800 font-extrabold text-white"
              >
                X
              </button>
            </div>

            <div className="border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-[11px] font-bold">
              <div className="mb-1 flex justify-between">
                <span className={missingMin > 0 ? "text-slate-700" : "text-emerald-700"}>
                  {missingMin > 0
                    ? `Faltam ${formatBRL(missingMin)} para a meta de lote (${formatBRL(minOrder)})`
                    : `Meta de lote (${formatBRL(minOrder)}) atingida!`}
                </span>
                <span>{minPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full bg-emerald-500 transition-all" style={{ width: `${minPct}%` }} />
              </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto bg-slate-50 p-4">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="mb-2 text-xs font-extrabold text-slate-900">Modalidade de Entrega</div>
                <div className="space-y-1.5 text-xs">
                  {[
                    { id: "excursao" as const, t: "Onibus de Excursao (+R$ 50,00)", s: "Despacho programado" },
                    { id: "retirada" as const, t: "Retirada no Balcao", s: "Sem taxa adicional" },
                    { id: "transportadora" as const, t: "Transportadora / Correios", s: "Envio nacional" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeliveryMethod(opt.id)}
                      className={`w-full rounded-xl border p-2 text-left ${
                        deliveryMethod === opt.id
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-800"
                      }`}
                    >
                      <div className="font-bold">{opt.t}</div>
                      <div className="text-[10px] opacity-75">{opt.s}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 bg-white p-4">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Subtotal ({count} un)</span>
                <strong className="text-slate-900">{formatBRL(liveSubtotalBrl)}</strong>
              </div>
              {excursionFee > 0 ? (
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Onibus de Excursao</span>
                  <strong className="text-slate-900">{formatBRL(excursionFee)}</strong>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-slate-100 pt-1 text-sm font-extrabold text-slate-900">
                <span>Total</span>
                <span>{formatBRL(grandTotalBrl)}</span>
              </div>
              <div className="flex justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-800">
                <span>Lucro Estimado na Revenda</span>
                <strong>+{formatBRL(liveProfitEst)}</strong>
              </div>
              <a
                href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                  `Ola *${store.name}*! Pedido com ${count} un — Subtotal ${formatBRL(liveSubtotalBrl)} | Total ${formatBRL(grandTotalBrl)} | Lucro estimado +${formatBRL(liveProfitEst)}.`,
                )}`}
                target="_blank"
                rel="noopener"
                className="flex min-h-[42px] w-full items-center justify-center rounded-xl bg-emerald-500 px-4 text-xs font-extrabold text-slate-950 no-underline hover:bg-emerald-400"
              >
                Enviar Pedido pelo WhatsApp
              </a>
            </div>
          </aside>
        </div>
      ) : null}

      {cmsOpen ? (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmsOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
        >
          <aside className="flex h-dvh w-full max-w-md flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between bg-slate-950 px-4 py-3.5 text-white">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">Nexa Atacado PRO</div>
                <h2 className="text-base font-extrabold">Logo &amp; Banners</h2>
              </div>
              <button
                type="button"
                onClick={() => setCmsOpen(false)}
                className="h-9 w-9 rounded-xl bg-slate-800 font-extrabold text-white"
              >
                X
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4 text-xs">
              <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="font-extrabold text-slate-900">Logo da Loja (URL)</div>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://..."
                  className="h-9 w-full rounded-lg border border-slate-300 px-2.5 text-xs"
                />
                <div className="flex items-center justify-between pt-1">
                  <span>Altura: <strong>{logoHeight}px</strong></span>
                  <input
                    type="range"
                    min={28}
                    max={56}
                    value={logoHeight}
                    onChange={(e) => setLogoHeight(Number(e.target.value) || 38)}
                    className="w-32"
                  />
                </div>
              </div>
              {slides.map((sl, idx) => (
                <div key={sl.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="font-extrabold text-slate-900">Banner #{idx + 1}</div>
                  <input
                    type="text"
                    value={sl.desktopImg}
                    onChange={(e) =>
                      setSlides((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, desktopImg: e.target.value } : item)),
                      )
                    }
                    placeholder="URL da imagem do banner"
                    className="h-9 w-full rounded-lg border border-slate-300 px-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={sl.title}
                    onChange={(e) =>
                      setSlides((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item)),
                      )
                    }
                    placeholder="Titulo do banner"
                    className="h-9 w-full rounded-lg border border-slate-300 px-2.5 text-xs"
                  />
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-white p-4">
              <button
                type="button"
                onClick={() => setCmsOpen(false)}
                className="min-h-[40px] w-full rounded-xl bg-blue-600 px-4 text-xs font-extrabold text-white hover:bg-blue-500"
              >
                Aplicar na Vitrine
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
