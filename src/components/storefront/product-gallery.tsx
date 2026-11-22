"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductArt } from "@/components/app/product-art";
import { cn } from "@/lib/utils";

export const isPhoto = (x: string) => /^https?:\/\//.test(x) || x.startsWith("data:image") || (x.startsWith("/") && !x.startsWith("//"));

/** Miniaturas clicáveis com a imagem escolhida em destaque. Sem imagens reais, mostra a arte padrão do produto. */
export function ThumbsGallery({ images, name, presentation = "standard" }: { images: string[]; name: string; presentation?: "standard" | "stadium" }) {
  const [i, setI] = React.useState(0);
  // Fotos reais: endereço externo, imagem enviada (/assets/…), imagem do próprio site (/demos/…) ou embutida; "art:" é só a ilustração.
  const list = images.filter(isPhoto);
  return (
    <div className="space-y-3">
      <div className="relative">
        <ProductArt images={list.length ? [list[i]!] : images} size="lg" alt={name} priority className={cn("rounded-2xl bg-neutral-100", presentation === "stadium" && "rounded-3xl ring-1 ring-black/10")} />
        {presentation === "stadium" ? <span className="absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm" style={{ background: "var(--sf-surface)", color: "var(--sf-text)" }}>FOTO {String(i + 1).padStart(2, "0")} <span className="px-1 text-[var(--sf-accent)]">/</span> {String(Math.max(list.length, 1)).padStart(2, "0")}</span> : null}
        {presentation === "stadium" && list.length > 1 ? <div className="absolute inset-y-0 right-3 flex items-center">
          <div className="flex flex-col gap-2">
            <button type="button" aria-label="Imagem anterior" onClick={() => setI((current) => (current - 1 + list.length) % list.length)} className="grid size-10 place-items-center rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] shadow-lg backdrop-blur transition hover:border-[var(--sf-accent)] hover:text-[var(--sf-accent)]"><ChevronLeft className="size-5" aria-hidden /></button>
            <button type="button" aria-label="Próxima imagem" onClick={() => setI((current) => (current + 1) % list.length)} className="grid size-10 place-items-center rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface)] text-[var(--sf-text)] shadow-lg backdrop-blur transition hover:border-[var(--sf-accent)] hover:text-[var(--sf-accent)]"><ChevronRight className="size-5" aria-hidden /></button>
          </div>
        </div> : null}
      </div>
      {list.length > 1 ? (
        <ul className="nl-scroll flex gap-2 overflow-x-auto pb-1" aria-label="Imagens do produto">
          {list.slice(0, 5).map((img, n) => <li key={n} className="w-[68px] shrink-0 sm:w-[76px]"><button type="button" onClick={() => setI(n)} aria-label={`Ver imagem ${n + 1}`} aria-current={i === n} className={cn("block w-full overflow-hidden rounded-xl border-2 transition", i === n ? "border-neutral-900 shadow-sm" : "border-transparent opacity-70 hover:opacity-100", presentation === "stadium" && i === n && "border-[var(--sf-accent)]")}><ProductArt images={[img]} size="md" alt="" className="bg-neutral-100" /></button></li>)}
        </ul>
      ) : null}
    </div>
  );
}
