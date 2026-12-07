"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ShoppingBag, Sparkles, Store, Truck, ArrowUpRight, Plus, Minus } from "lucide-react";
import type { PublicProduct } from "@/lib/queries/storefront";
import { useCart } from "@/components/storefront/cart-context";
import type { ThemeV2Config } from "@/lib/themes/v2/types";

type CategoryItem = { id: string; name: string; slug: string };

type StoreSummary = {
  name: string;
  slug: string;
  logoUrl: string | null;
  logoText: string | null;
  whatsapp: string | null;
  address: string | null;
};

function formatBrl(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function LuisFornecedorTheme({
  store,
  categories,
  products,
  config,
}: {
  store: StoreSummary;
  categories: CategoryItem[];
  products: PublicProduct[];
  config: ThemeV2Config;
}) {
  const { add, count, subtotal } = useCart();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [search, setSearch] = React.useState<string>("");
  const [slideIdx, setSlideIdx] = React.useState<number>(0);
  const [qtyMap, setQtyMap] = React.useState<Record<string, number>>({});
  const [addedId, setAddedId] = React.useState<string | null>(null);

  const slides = config.heroSlides;
  const activeSlide = slides[slideIdx] ?? slides[0];

  React.useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length]);

  const filteredProducts = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = selectedCategory === "all" || p.categoryId === selectedCategory;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [products, selectedCategory, search]);

  const getQty = (p: PublicProduct) => qtyMap[p.id] ?? Math.max(1, p.minimoModelo || 1);

  const handleAdd = (p: PublicProduct, overrideQty?: number) => {
    const step = Math.max(1, p.multiploModelo || 1);
    const minQ = Math.max(1, p.minimoModelo || 1);
    const rawQty = overrideQty ?? getQty(p);
    const finalQty = Math.max(minQ, Math.round(rawQty / step) * step);
    const unitCents = p.atacadoCents && p.atacadoCents > 0 ? p.atacadoCents : p.priceCents;
    const maxAllowed = p.available > 0 ? p.available : 9999;

    add({
      productId: p.id,
      name: p.name,
      label: p.categoryName || "Unidade",
      unitPriceCents: unitCents,
      quantity: Math.min(maxAllowed, finalQty),
      images: p.images,
      max: maxAllowed,
      atacadoCents: p.atacadoCents,
      categoryId: p.categoryId,
    });
    setAddedId(p.id);
    setTimeout(() => setAddedId((cur) => (cur === p.id ? null : cur)), 1200);
  };

  return (
    <div data-store-theme={config.themeKey} data-engine-version={config.engineVersion} className="w-full">
      <section className="border-b border-black/10 bg-[#090d16] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            {store.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={store.logoUrl} alt={store.name} className="h-9 w-auto rounded-md bg-white/5 p-1 object-contain" />
            ) : (
              <div className="flex h-9 items-center rounded-md bg-blue-600 px-3 text-xs font-bold tracking-wide">
                {store.logoText || store.name}
              </div>
            )}
            <div className="text-xs text-slate-300">
              <div className="font-semibold text-white">{store.name}</div>
              <div>{config.wholesale.pickupLabel} • {config.wholesale.cutoffLabel}</div>
            </div>
          </div>

          <div className="relative min-w-[240px] max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar no catálogo real da loja..."
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none"
            />
          </div>

          <Link
            href={`/store/${store.slug}/cart`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Meu Pedido ({count}) • {formatBrl(subtotal)}</span>
          </Link>
        </div>
      </section>

      {activeSlide ? (
        <section className="relative overflow-hidden bg-[#090d16] text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:py-12">
            <div className="space-y-4 lg:col-span-5">
              {activeSlide.badge ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeSlide.badge}
                </span>
              ) : null}
              <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{activeSlide.title}</h1>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{activeSlide.subtitle}</p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {activeSlide.ctaPrimaryLabel ? (
                  <a
                    href={activeSlide.ctaPrimaryHref || "#catalogo-real"}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    <span>{activeSlide.ctaPrimaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                {activeSlide.ctaSecondaryLabel && activeSlide.ctaSecondaryHref ? (
                  <a
                    href={activeSlide.ctaSecondaryHref}
                    target={activeSlide.ctaSecondaryHref.startsWith("http") ? "_blank" : undefined}
                    rel={activeSlide.ctaSecondaryHref.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    <span>{activeSlide.ctaSecondaryLabel}</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 sm:aspect-[16/9]">
                {activeSlide.desktopImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeSlide.desktopImageUrl}
                    alt={activeSlide.title}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    Slot de banner Hero pronto para imagem do sistema
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 py-3 text-xs text-neutral-700 sm:grid-cols-3 sm:px-6">
          <div className="flex items-center gap-2 font-medium">
            <Truck className="h-4 w-4 shrink-0 text-blue-600" />
            <span>Pedido mínimo para envio: {formatBrl(config.wholesale.minShippingCents)}</span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Store className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{config.wholesale.pickupLabel} {config.wholesale.pickupNoMinimum ? "(sem mínimo)" : ""}</span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
            <span>{products.length} produtos ativos sincronizados com o estoque</span>
          </div>
        </div>
      </section>

      <section id="catalogo-real" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">Catálogo Real da Loja</h2>
            <p className="text-xs text-neutral-600 sm:text-sm">
              Exibindo {filteredProducts.length} de {products.length} itens cadastrados em {store.name}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              Todos ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center text-sm text-neutral-600">
            Nenhum produto encontrado para o filtro atual.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {filteredProducts.map((p) => {
              const unitPrice = p.atacadoCents && p.atacadoCents > 0 ? p.atacadoCents : p.priceCents;
              const qty = getQty(p);
              const resaleEstimate = Math.round(unitPrice * config.wholesale.defaultResaleMultiplier);

              return (
                <article
                  key={p.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-3 transition hover:border-neutral-300 hover:shadow-sm sm:p-4"
                >
                  <div>
                    <Link href={`/store/${store.slug}/product/${p.slug}`} className="block overflow-hidden rounded-xl bg-neutral-100">
                      <div className="aspect-[4/5] w-full overflow-hidden">
                        {p.images[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">Sem foto</div>
                        )}
                      </div>
                    </Link>

                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                      <span className="truncate">{p.categoryName || "Catálogo"}</span>
                      <span>{p.available > 0 ? `${p.available} em estoque` : "Sob consulta"}</span>
                    </div>

                    <Link href={`/store/${store.slug}/product/${p.slug}`} className="mt-1 block">
                      <h3 className="line-clamp-2 text-sm font-semibold text-neutral-900 hover:underline">{p.name}</h3>
                    </Link>
                  </div>

                  <div className="mt-3 space-y-2.5 border-t border-neutral-100 pt-3">
                    <div>
                      <div className="text-base font-bold text-neutral-900">{formatBrl(unitPrice)}</div>
                      <div className="text-[11px] text-emerald-700">
                        Revenda sugerida: ~{formatBrl(resaleEstimate)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-1.5">
                      <div className="inline-flex items-center rounded-lg border border-neutral-200">
                        <button
                          type="button"
                          aria-label="Diminuir quantidade"
                          onClick={() =>
                            setQtyMap((prev) => ({
                              ...prev,
                              [p.id]: Math.max(Math.max(1, p.minimoModelo || 1), qty - Math.max(1, p.multiploModelo || 1)),
                            }))
                          }
                          className="p-1.5 text-neutral-700 hover:bg-neutral-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-semibold">{qty}</span>
                        <button
                          type="button"
                          aria-label="Aumentar quantidade"
                          onClick={() =>
                            setQtyMap((prev) => ({
                              ...prev,
                              [p.id]: qty + Math.max(1, p.multiploModelo || 1),
                            }))
                          }
                          className="p-1.5 text-neutral-700 hover:bg-neutral-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(p)}
                        className="flex-1 rounded-lg bg-neutral-900 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
                      >
                        {addedId === p.id ? "Adicionado!" : "Adicionar"}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {config.wholesale.quickQuantities.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleAdd(p, q)}
                          className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-700 hover:bg-neutral-200"
                        >
                          +{q} un
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
