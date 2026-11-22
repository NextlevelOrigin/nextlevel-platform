import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductArt } from "@/components/app/product-art";
import type { PublicProduct } from "@/lib/queries/storefront";
import { QuickViewButton } from "./quick-view";
import { PrecoDoCard, SeloDoCard } from "./atacado-no-card";
import { cn } from "@/lib/utils";

export function ProductCard({ product, slug, quickView = false, cardStyle = "standard" }: { product: PublicProduct; slug: string; quickView?: boolean; cardStyle?: "standard" | "stadium" }) {
  const soldOut = product.available === 0;
  const stadium = cardStyle === "stadium";
  const link = (
    <Link href={`/store/${slug}/product/${product.slug}`} className={cn("group block", stadium && "overflow-hidden rounded-2xl bg-[var(--sf-surface)] p-2 text-[var(--sf-text)] ring-1 ring-[var(--sf-border)] transition duration-300 hover:-translate-y-1 hover:shadow-xl")}>
      <div className={cn("relative overflow-hidden rounded-xl bg-neutral-100 transition-transform duration-300 group-hover:-translate-y-0.5", stadium && "rounded-xl ring-1 ring-[var(--sf-border)]")}>
        <ProductArt images={product.images} size="lg" className="bg-neutral-100 transition-transform duration-500 group-hover:scale-[1.03]" />
        {/* Selo do kit Black (D242): só aparece quando a loja liga o kit (CSS em [data-black]). */}
        {!soldOut ? <span className="sf-selo-black absolute bottom-3 left-3 hidden rounded-md bg-neutral-950 px-2 py-1 text-[10px] font-bold tracking-wider text-[#22e08a]">BLACK</span> : null}
        {soldOut ? <span className="absolute left-3 top-3 rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white" style={stadium ? { background: "var(--sf-primary)", color: "var(--sf-on-primary)" } : undefined}>Esgotado</span> : product.available <= 5 ? <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-neutral-950 shadow-sm" style={stadium ? { background: "var(--sf-warning)", color: "var(--sf-on-warning)" } : undefined}>Últimas unidades</span> : <SeloDoCard product={product} />}
      </div>
      <div className={cn("mt-3 space-y-0.5", stadium && "mt-0 rounded-b-xl px-2 pb-2 pt-3")}>
        <div className={cn("flex items-center justify-between gap-2 text-xs", stadium ? "font-semibold uppercase tracking-[0.14em] text-[var(--sf-muted)]" : "text-neutral-500")}>
          <span className="truncate">{product.categoryName}</span>
          {stadium ? <ArrowUpRight className="size-4 shrink-0 text-[var(--sf-accent)]" aria-hidden /> : null}
        </div>
        <h3 className={cn("line-clamp-2 text-sm leading-snug group-hover:underline", stadium ? "font-[family-name:var(--sf-font-heading)] font-semibold text-[var(--sf-text)]" : "font-medium text-neutral-900")}>{product.name}</h3>
        <PrecoDoCard product={product} presentation={stadium ? "stadium" : "standard"} />
      </div>
    </Link>
  );
  if (!quickView || soldOut) return link;
  // Com compra rápida o botão fica fora do link (não pode haver botão dentro de link) e sobre a área da imagem.
  return (
    <div className="group relative">
      {link}
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/5]"><QuickViewButton product={product} slug={slug} presentation={cardStyle} /></div>
    </div>
  );
}
