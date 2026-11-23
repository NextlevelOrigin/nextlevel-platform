"use client";

import { useState } from "react";
import { ProductCard, type ProductCardProps } from "./product-card";

export type ShowcaseItem = ProductCardProps & { id: string };
export type ShowcaseTab = { id: string; label: string; items: ShowcaseItem[] };

/**
 * Vitrine com abas (Novidades / Destaques / Mais vendidos).
 * Acessível: `tablist`/`tab`/`tabpanel`, foco visível e seleção por `aria-selected`.
 */
export function ShowcaseTabs({ tabs }: { tabs: ShowcaseTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  if (!current) return null;
  return (
    <div>
      <div role="tablist" aria-label="Vitrines" className="sfk-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            id={`tab-${t.id}`}
            aria-selected={t.id === current.id}
            aria-controls={`panel-${t.id}`}
            className="sfk-tab"
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} className="sfk-grid">
        {current.items.map(({ id, ...produto }) => <ProductCard key={id} {...produto} />)}
      </div>
    </div>
  );
}
