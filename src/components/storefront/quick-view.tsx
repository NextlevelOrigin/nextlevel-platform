"use client";
import * as React from "react";
import { Eye, X } from "lucide-react";
import { BuyBox } from "@/components/storefront/buy-box";
import { ProductArt } from "@/components/app/product-art";
import type { PublicProduct } from "@/lib/queries/storefront";
import { cn } from "@/lib/utils";

/** "Compra rápida": abre o produto em uma janela (elemento <dialog> nativo: foco preso e Esc fecham) sem sair da página. */
export function QuickViewButton({ product, slug, presentation = "standard" }: { product: PublicProduct; slug: string; presentation?: "standard" | "stadium" }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); ref.current?.showModal(); }} className={cn("pointer-events-auto absolute inset-x-3 bottom-3 z-10 inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium shadow-md backdrop-blur transition sm:translate-y-2 sm:opacity-0 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:opacity-100", presentation === "stadium" ? "border border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] hover:border-[var(--sf-accent)]" : "bg-white/95 text-neutral-900 hover:bg-white")}>
        <Eye className="size-4" aria-hidden /> Compra rápida<span className="sr-only">: {product.name}</span>
      </button>
      <dialog ref={ref} aria-label={`Compra rápida: ${product.name}`} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }} className={cn("pointer-events-auto m-auto w-[min(56rem,calc(100%-2rem))] rounded-2xl border-0 p-0 shadow-2xl backdrop:bg-black/50", presentation === "stadium" ? "bg-[var(--sf-background)] text-[var(--sf-text)]" : "bg-white text-neutral-900")}>
        <div className="relative grid gap-6 p-5 sm:grid-cols-2 sm:p-8">
          <button type="button" onClick={() => ref.current?.close()} aria-label="Fechar" className={cn("absolute right-3 top-3 z-10 rounded-full p-2", presentation === "stadium" ? "bg-[var(--sf-surface)] text-[var(--sf-text)] hover:brightness-110" : "bg-neutral-100 hover:bg-neutral-200")}><X className="size-4" aria-hidden /></button>
          <ProductArt images={product.images} size="lg" alt={product.name} className="rounded-xl bg-neutral-100" />
          <BuyBox product={product} slug={slug} presentation={presentation} />
        </div>
      </dialog>
    </>
  );
}
