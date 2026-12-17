/**
 * Novo Motor de Temas — Engine de renderização
 * Converte seções e blocos em HTML da loja pública.
 * Renderização no servidor (Node), sem HTML/JS livre do cliente.
 */

import type { Section, Template, PageKind, Region, ThemeGlobals } from "../types";
import { validateSection, LIMITS } from "../schema";

/** Contexto de renderização: dados da loja que as seções podem usar. */
export interface RenderContext {
  storeName: string;
  slug: string;
  logoUrl?: string | null;
  whatsapp?: string | null;
  accentColor?: string;
  primaryColor?: string;
  products: Array<{ id: string; name: string; priceCents: number; imageUrl?: string | null }>;
  categories: Array<{ id: string; name: string; slug: string }>;
}

/** Resultado da renderização. */
export interface RenderResult {
  html: string;
  issues: string[];
}

/** Renderiza um modelo (template) em HTML. */
export function renderTemplate(template: Template, ctx: RenderContext, page: PageKind): RenderResult {
  const issues: string[] = [];
  let html = "";

  if (template.order.length > LIMITS.maxSectionsPerPage) {
    issues.push(`Limite de ${LIMITS.maxSectionsPerPage} seções por página.`);
  }

  for (const id of template.order) {
    const section = template.sections[id];
    if (!section) continue;
    if (section.hidden) continue;

    const validation = validateSection(section.type, section);
    if (!validation.ok) {
      issues.push(`Seção "${id}": ${validation.issues.join("; ")}`);
      continue;
    }

    html += renderSection(section, ctx, page);
  }

  return { html, issues };
}

/** Renderiza uma seção individual em HTML. */
function renderSection(section: Section, ctx: RenderContext, page: PageKind): string {
  switch (section.type) {
    case "hero":
      return renderHero(section, ctx);
    case "banner":
      return renderBanner(section, ctx);
    case "product-grid":
      return renderProductGrid(section, ctx);
    case "cart":
      return renderCart(section, ctx);
    default:
      return `<!-- Seção desconhecida: ${section.type} -->`;
  }
}

/** Seção hero: destaque principal com imagem e CTA. */
function renderHero(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const title = String(s.title ?? ctx.storeName);
  const subtitle = String(s.subtitle ?? "");
  const ctaLabel = String(s.ctaLabel ?? "Ver catálogo");
  const ctaHref = String(s.ctaHref ?? "/catalog");
  const img = String(s.desktopImageUrl ?? "");

  return `
    <section class="nl-hero" style="background: var(--nl-accent, ${ctx.accentColor ?? "#16a34a"}); color: #ffffff; padding: 48px 20px; text-align: center;">
      ${img ? `<img src="${img}" alt="${title}" style="max-width: 100%; height: auto; display: block; margin: 0 auto 16px;">` : ""}
      <h1 style="font-size: 2rem; margin: 0 0 12px;">${escapeHtml(title)}</h1>
      ${subtitle ? `<p style="font-size: 1rem; margin: 0 0 16px; opacity: 0.9;">${escapeHtml(subtitle)}</p>` : ""}
      <a href="${escapeHtml(ctaHref)}" class="nl-cta" style="display: inline-block; background: #ffffff; color: #000000; padding: 12px 24px; text-decoration: none; font-weight: 700; border-radius: 6px;">${escapeHtml(ctaLabel)}</a>
    </section>
  `;
}

/** Seção banner: imagem com link opcional. */
function renderBanner(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const imageUrl = String(s.imageUrl ?? "");
  const linkUrl = String(s.linkUrl ?? "#");
  const alt = String(s.alt ?? "Banner");
  const position = String(s.position ?? "center");

  if (!imageUrl) return "";

  const tag = linkUrl ? "a" : "div";
  const openTag = linkUrl ? `<a href="${escapeHtml(linkUrl)}">` : `<div>`;
  const closeTag = linkUrl ? `</a>` : `</div>`;

  return `
    <section class="nl-banner" style="text-align: ${position}; margin: 20px 0;">
      ${openTag}<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(alt)}" style="max-width: 100%; height: auto; display: inline-block; border-radius: 8px;">${closeTag}
    </section>
  `;
}

/** Seção product-grid: vitrine de produtos. */
function renderProductGrid(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const title = String(s.title ?? "Produtos");
  const columns = Number(s.columns ?? 3);
  const showPrice = s.showPrice !== false;
  const showAddToCart = s.showAddToCart !== false;

  const products = ctx.products.slice(0, columns * 2);
  const itemsHtml = products.map((p) => `
    <article class="nl-product-card" style="display: inline-block; width: calc(100% / ${columns} - 16px); margin: 8px; vertical-align: top; text-align: left;">
      ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" style="width: 100%; height: auto; border-radius: 6px;">` : ""}
      <h3 style="font-size: 1rem; margin: 8px 0 4px;">${escapeHtml(p.name)}</h3>
      ${showPrice ? `<p style="font-size: 0.9rem; margin: 0 0 8px; font-weight: 700;">R$ ${(p.priceCents / 100).toFixed(2)}</p>` : ""}
      ${showAddToCart ? `<button class="nl-add-to-cart" style="width: 100%; padding: 8px; background: var(--nl-accent, ${ctx.accentColor ?? "#16a34a"}); color: #ffffff; border: none; border-radius: 6px; cursor: pointer;">Adicionar</button>` : ""}
    </article>
  `).join("");

  return `
    <section class="nl-product-grid">
      <h2 style="text-align: center; margin: 24px 0 16px;">${escapeHtml(title)}</h2>
      <div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center;">
        ${itemsHtml}
      </div>
    </section>
  `;
}

/** Seção carrinho: resumo do pedido. */
function renderCart(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const minOrderCents = Number(s.minOrderCents ?? 0);

  return `
    <section class="nl-cart" style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 20px 0;">
      <h2 style="margin-top: 0;">Seu Pedido</h2>
      <div class="nl-cart-items" style="margin-bottom: 16px;"></div>
      ${minOrderCents > 0 ? `<p style="font-size: 0.85rem; color: #64748b;">Pedido mínimo: R$ ${(minOrderCents / 100).toFixed(2)}</p>` : ""}
      <button class="nl-checkout" style="width: 100%; padding: 12px; background: #16a34a; color: #ffffff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer;">Finalizar Pedido</button>
    </section>
  `;
}

/** Escapa HTML para evitar injeção. */
function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]!));
}
