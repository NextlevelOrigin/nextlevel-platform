/**
 * Novo Motor de Temas — Engine de renderização
 * Converte seções e blocos em HTML da loja pública.
 * Renderização no servidor (Node), sem HTML/JS livre do cliente.
 * Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas.
 */

import type { Section, Template, PageKind, Region, ThemeGlobals } from "../types";
import { validateSection, LIMITS } from "../schema";
import { getShopParts } from "../sections";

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
    // --- Hero / Banner ---
    case "hero":
      return renderHero(section, ctx);
    case "banner":
      return renderBanner(section, ctx);

    // --- Header ---
    case "header-logo":
      return renderHeaderLogo(section, ctx);
    case "header-search":
      return renderHeaderSearch(section, ctx);
    case "header-cart":
      return renderHeaderCart(section, ctx);
    case "header-whatsapp":
      return renderHeaderWhatsApp(section, ctx);

    // --- Menus ---
    case "menu-main":
      return renderMenuMain(section, ctx);
    case "menu-secondary":
      return renderMenuSecondary(section, ctx);

    // --- Mobile ---
    case "mobile-hamburger":
      return renderMobileHamburger(section, ctx);
    case "mobile-bottom-nav":
      return renderMobileBottomNav(section, ctx);

    // --- Módulos extras ---
    case "module-trust-bar":
      return renderModuleTrustBar(section, ctx);
    case "module-countdown":
      return renderModuleCountdown(section, ctx);
    case "module-discount-badge":
      return renderModuleDiscountBadge(section, ctx);
    case "module-reviews":
      return renderModuleReviews(section, ctx);
    case "module-faq":
      return renderModuleFaq(section, ctx);

    // --- Box do produto ---
    case "product-box-image":
      return renderProductBoxImage(section, ctx);
    case "product-box-price":
      return renderProductBoxPrice(section, ctx);
    case "product-box-description":
      return renderProductBoxDescription(section, ctx);
    case "product-box-buy-button":
      return renderProductBoxBuyButton(section, ctx);
    case "product-box-variations":
      return renderProductBoxVariations(section, ctx);
    case "product-box-sticky-bar":
      return renderProductBoxStickyBar(section, ctx);

    // --- Página do produto ---
    case "product-tabs":
      return renderProductTabs(section, ctx);
    case "product-related":
      return renderProductRelated(section, ctx);
    case "product-lookbook":
      return renderProductLookbook(section, ctx);
    case "product-video":
      return renderProductVideo(section, ctx);

    // --- Checkout ---
    case "checkout-address":
      return renderCheckoutAddress(section, ctx);
    case "checkout-payment":
      return renderCheckoutPayment(section, ctx);
    case "checkout-installments":
      return renderCheckoutInstallments(section, ctx);
    case "checkout-min-order":
      return renderCheckoutMinOrder(section, ctx);

    // --- Rodapé ---
    case "footer-links":
      return renderFooterLinks(section, ctx);
    case "footer-social":
      return renderFooterSocial(section, ctx);
    case "footer-contact":
      return renderFooterContact(section, ctx);
    case "footer-legal":
      return renderFooterLegal(section, ctx);
    case "footer-newsletter":
      return renderFooterNewsletter(section, ctx);

    // --- Banners por página ---
    case "banner-hero":
      return renderBannerHero(section, ctx);
    case "banner-category":
      return renderBannerCategory(section, ctx);
    case "banner-product":
      return renderBannerProduct(section, ctx);
    case "banner-cart":
      return renderBannerCart(section, ctx);

    // --- Vitrine de produtos (product-grid) ---
    case "product-grid":
      return renderProductGrid(section, ctx);

    // --- Carrinho ---
    case "cart":
      return renderCart(section, ctx);

    default:
      return `<!-- Seção desconhecida: ${section.type} -->`;
  }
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

/** Estilo base do tema aplicado a todas as seções. */
function themeStyle(ctx: RenderContext): string {
  return `
    <style>
      :root { --nl-accent: ${ctx.accentColor ?? "#2563eb"}; --nl-primary: ${ctx.primaryColor ?? "#0f172a"}; }
      * { box-sizing: border-box; }
      body { font-family: system-ui, -apple-system, sans-serif; margin: 0; color: #0f172a; }
      .nl-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
      .nl-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: var(--nl-accent); color: #ffffff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; text-decoration: none; }
      .nl-btn:hover { opacity: 0.9; }
      .nl-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff; }
      .nl-text-center { text-align: center; }
      .nl-flex { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
      .nl-grid { display: grid; gap: 16px; }
      img { max-width: 100%; height: auto; border-radius: 6px; }
    </style>
  `;
}

/** Cabeçalho compartilhado com logo, busca, carrinho, whatsapp. */
function renderHeaderShell(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const showLogo = s.showLogo !== false;
  const showSearch = s.showSearch !== false;
  const showCart = s.showCart !== false;
  const showWhatsApp = s.showWhatsApp === true;
  const height = Number(s.height ?? 64);
  const background = String(s.background ?? "#ffffff");
  const textColor = String(s.textColor ?? "#0f172a");

  return `
    <header class="nl-header" style="height:${height}px; background:${escapeHtml(background)}; color:${escapeHtml(textColor)}; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 100;">
      <div class="nl-container nl-flex" style="height:${height}px;">
        ${showLogo ? `<div class="nl-logo" style="font-weight: 700; font-size: 1.25rem;">${escapeHtml(ctx.storeName)}</div>` : ""}
        ${showSearch ? `<div class="nl-search" style="flex: 1; max-width: 320px;"><input type="search" placeholder="Buscar produtos" style="width: 100%; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: #ffffff;"></div>` : ""}
        <div class="nl-flex" style="gap: 12px; margin-left: auto;">
          ${showCart ? `<button class="nl-btn" style="background: transparent; color: inherit; padding: 6px 12px;">🛒 Carrinho</button>` : ""}
          ${showWhatsApp ? `<a href="https://wa.me/${escapeHtml(String(ctx.whatsapp ?? ""))}" class="nl-btn" style="background: #25D366;">💬 WhatsApp</a>` : ""}
        </div>
      </div>
    </header>
  `;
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
    <section class="nl-hero nl-card" style="text-align: center; padding: 48px 20px; background: var(--nl-accent); color: #ffffff;">
      ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(title)}" style="max-width: 100%; height: auto; display: block; margin: 0 auto 16px;">` : ""}
      <h1 style="font-size: 2rem; margin: 0 0 12px;">${escapeHtml(title)}</h1>
      ${subtitle ? `<p style="font-size: 1rem; margin: 0 0 16px; opacity: 0.9;">${escapeHtml(subtitle)}</p>` : ""}
      <a href="${escapeHtml(ctaHref)}" class="nl-btn" style="background: #ffffff; color: #000000;">${escapeHtml(ctaLabel)}</a>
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
    <article class="nl-card nl-product-card" style="display: flex; flex-direction: column;">
      ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}">` : ""}
      <h3 style="font-size: 1rem; margin: 8px 0 4px;">${escapeHtml(p.name)}</h3>
      ${showPrice ? `<p style="font-size: 0.9rem; margin: 0 0 8px; font-weight: 700;">R$ ${(p.priceCents / 100).toFixed(2)}</p>` : ""}
      ${showAddToCart ? `<button class="nl-btn" style="width: 100%;">Adicionar ao carrinho</button>` : ""}
    </article>
  `).join("");

  const colStyle = columns === 2 ? "grid-template-columns: repeat(2, 1fr);" : columns === 4 ? "grid-template-columns: repeat(4, 1fr);" : "grid-template-columns: repeat(3, 1fr);";

  return `
    <section class="nl-product-grid">
      <h2 style="text-align: center; margin: 24px 0 16px;">${escapeHtml(title)}</h2>
      <div class="nl-container nl-grid" style="${colStyle}">${itemsHtml}</div>
    </section>
  `;
}

/** Seção carrinho: resumo do pedido. */
function renderCart(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const minOrderCents = Number(s.minOrderCents ?? 0);

  return `
    <section class="nl-card nl-cart">
      <h2 style="margin-top: 0;">Seu Pedido</h2>
      <div class="nl-cart-items" style="margin-bottom: 16px;"></div>
      ${minOrderCents > 0 ? `<p style="font-size: 0.85rem; color: #64748b;">Pedido mínimo: R$ ${(minOrderCents / 100).toFixed(2)}</p>` : ""}
      <button class="nl-btn" style="width: 100%;">Finalizar Pedido</button>
    </section>
  `;
}

/* ============ HEADER ============ */

function renderHeaderLogo(section: Section, ctx: RenderContext): string {
  const s = section.settings as Record<string, unknown>;
  const logoUrl = String(s.logoUrl ?? "");
  const name = String(s.name ?? ctx.storeName);
  return `<div class="nl-header-logo" style="font-weight: 700; font-size: 1.25rem; display: flex; align-items: center; gap: 8px;">${logoUrl ? `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(name)}" style="height: 32px;">` : ""}${escapeHtml(name)}</div>`;
}

function renderHeaderSearch(section: Section, ctx: RenderContext): string {
  return `<div class="nl-header-search" style="flex: 1; max-width: 320px;"><input type="search" placeholder="Buscar produtos" style="width: 100%; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: #ffffff;"></div>`;
}

function renderHeaderCart(section: Section, ctx: RenderContext): string {
  return `<button class="nl-btn" style="background: transparent; color: inherit; padding: 6px 12px;">🛒 Carrinho</button>`;
}

function renderHeaderWhatsApp(section: Section, ctx: RenderContext): string {
  return `<a href="https://wa.me/${escapeHtml(String(ctx.whatsapp ?? ""))}" class="nl-btn" style="background: #25D366;">💬 WhatsApp</a>`;
}

/* ============ MENUS ============ */

function renderMenuMain(section: Section, ctx: RenderContext): string {
  const items = ctx.categories.map((c) => `<a href="/catalog?category=${c.slug}" class="nl-menu-item">${escapeHtml(c.name)}</a>`).join("");
  return `<nav class="nl-menu-main" style="display: flex; gap: 24px;">${items}</nav>`;
}

function renderMenuSecondary(section: Section, ctx: RenderContext): string {
  return `<nav class="nl-menu-secondary" style="display: flex; gap: 16px; font-size: 0.9rem; color: #64748b;"></nav>`;
}

/* ============ MOBILE ============ */

function renderMobileHamburger(section: Section, ctx: RenderContext): string {
  return `<button class="nl-mobile-hamburger" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">☰</button>`;
}

function renderMobileBottomNav(section: Section, ctx: RenderContext): string {
  return `<nav class="nl-mobile-bottom-nav" style="display: flex; justify-content: space-around; padding: 8px 0; border-top: 1px solid #e2e8f0; background: #ffffff; position: fixed; bottom: 0; left: 0; right: 0;"><a href="/">Início</a><a href="/catalog">Produtos</a><a href="/cart">Carrinho</a><a href="/conta">Conta</a></nav>`;
}

/* ============ MÓDULOS EXTRAS ============ */

function renderModuleTrustBar(section: Section, ctx: RenderContext): string {
  return `<div class="nl-module-trust-bar nl-card" style="text-align: center; font-size: 0.85rem; color: #64748b;">🔒 Pagamento seguro • Frete grátis • Troca fácil</div>`;
}

function renderModuleCountdown(section: Section, ctx: RenderContext): string {
  return `<div class="nl-module-countdown" style="text-align: center; font-weight: 700; color: #dc2626;">⏰ Oferta por tempo limitado!</div>`;
}

function renderModuleDiscountBadge(section: Section, ctx: RenderContext): string {
  return `<span class="nl-module-discount-badge" style="background: #ef4444; color: #ffffff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">-20%</span>`;
}

function renderModuleReviews(section: Section, ctx: RenderContext): string {
  return `<div class="nl-module-reviews" style="font-size: 0.9rem; color: #64748b;">★★★★★ (128 avaliações)</div>`;
}

function renderModuleFaq(section: Section, ctx: RenderContext): string {
  return `<div class="nl-module-faq" style="max-width: 600px; margin: 0 auto;"></div>`;
}

/* ============ BOX DO PRODUTO ============ */

function renderProductBoxImage(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-box-image" style="text-align: center;"><img src="/api/img/placeholder?w=600" alt="Produto" style="border-radius: 8px;"></div>`;
}

function renderProductBoxPrice(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-box-price" style="font-size: 1.25rem; font-weight: 700; margin: 8px 0;">R$ 0,00</div>`;
}

function renderProductBoxDescription(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-box-description" style="color: #475569; line-height: 1.6;">Descrição do produto.</div>`;
}

function renderProductBoxBuyButton(section: Section, ctx: RenderContext): string {
  return `<button class="nl-btn" style="width: 100%; margin-top: 8px;">Comprar</button>`;
}

function renderProductBoxVariations(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-box-variations" style="display: flex; gap: 8px; flex-wrap: wrap;"></div>`;
}

function renderProductBoxStickyBar(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-box-sticky-bar" style="position: fixed; bottom: 0; left: 0; right: 0; background: #ffffff; border-top: 1px solid #e2e8f0; padding: 12px; display: none;"></div>`;
}

/* ============ PÁGINA DO PRODUTO ============ */

function renderProductTabs(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-tabs" style="border-top: 1px solid #e2e8f0; margin-top: 24px;"><div style="display: flex; gap: 24px; padding: 16px 0;"><button>Descrição</button><button>Envio</button><button>Trocas</button></div></div>`;
}

function renderProductRelated(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-related" style="margin-top: 24px;"><h3>Você também pode gostar</h3><div class="nl-flex"></div></div>`;
}

function renderProductLookbook(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-lookbook" style="margin-top: 24px;"><h3>Look completo</h3><div class="nl-grid" style="grid-template-columns: repeat(3, 1fr);"></div></div>`;
}

function renderProductVideo(section: Section, ctx: RenderContext): string {
  return `<div class="nl-product-video" style="margin-top: 24px; aspect-ratio: 16/9; background: #f1f5f9; border-radius: 8px;"></div>`;
}

/* ============ CHECKOUT ============ */

function renderCheckoutAddress(section: Section, ctx: RenderContext): string {
  return `<div class="nl-checkout-address nl-card" style="max-width: 600px;"><h3>Endereço de entrega</h3><form style="display: grid; gap: 12px;"><input placeholder="CEP" style="padding: 10px; border: 1px solid #e2e8f0; border-radius: 6px;"><input placeholder="Rua e número" style="padding: 10px; border: 1px solid #e2e8f0; border-radius: 6px;"><input placeholder="Complemento" style="padding: 10px; border: 1px solid #e2e8f0; border-radius: 6px;"></form></div>`;
}

function renderCheckoutPayment(section: Section, ctx: RenderContext): string {
  return `<div class="nl-checkout-payment nl-card" style="max-width: 600px; margin-top: 16px;"><h3>Pagamento</h3><div style="display: flex; gap: 12px;"><button class="nl-btn" style="flex: 1;">PIX</button><button class="nl-btn" style="flex: 1; background: transparent; color: inherit; border: 1px solid #e2e8f0;">Cartão</button></div></div>`;
}

function renderCheckoutInstallments(section: Section, ctx: RenderContext): string {
  return `<div class="nl-checkout-installments" style="margin-top: 16px; font-size: 0.85rem; color: #64748b;">Em até 12x no cartão</div>`;
}

function renderCheckoutMinOrder(section: Section, ctx: RenderContext): string {
  return `<div class="nl-checkout-min-order" style="margin-top: 16px; font-size: 0.85rem; color: #64748b;">Pedido mínimo: R$ 0,00</div>`;
}

/* ============ RODAPÉ ============ */

function renderFooterLinks(section: Section, ctx: RenderContext): string {
  return `<div class="nl-footer-links" style="display: flex; gap: 24px; font-size: 0.9rem;"><a href="/sobre">Sobre</a><a href="/contato">Contato</a><a href="/ajuda">Ajuda</a></div>`;
}

function renderFooterSocial(section: Section, ctx: RenderContext): string {
  return `<div class="nl-footer-social" style="display: flex; gap: 16px;"><a href="#" style="color: #64748b;">Instagram</a><a href="#" style="color: #64748b;">Facebook</a></div>`;
}

function renderFooterContact(section: Section, ctx: RenderContext): string {
  return `<div class="nl-footer-contact" style="font-size: 0.9rem; color: #64748b;">${escapeHtml(ctx.storeName)} • ${escapeHtml(String(ctx.whatsapp ?? ""))}</div>`;
}

function renderFooterLegal(section: Section, ctx: RenderContext): string {
  return `<div class="nl-footer-legal" style="font-size: 0.75rem; color: #94a3b8; margin-top: 16px;">© ${new Date().getFullYear()} ${escapeHtml(ctx.storeName)}. Todos os direitos reservados.</div>`;
}

function renderFooterNewsletter(section: Section, ctx: RenderContext): string {
  return `<div class="nl-footer-newsletter" style="margin-top: 16px;"><input type="email" placeholder="Seu e-mail" style="padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px;"><button class="nl-btn" style="margin-top: 8px;">Inscrever</button></div>`;
}

/* ============ BANNERS POR PÁGINA ============ */

function renderBannerHero(section: Section, ctx: RenderContext): string {
  return renderBanner(section, ctx);
}

function renderBannerCategory(section: Section, ctx: RenderContext): string {
  return renderBanner(section, ctx);
}

function renderBannerProduct(section: Section, ctx: RenderContext): string {
  return renderBanner(section, ctx);
}

function renderBannerCart(section: Section, ctx: RenderContext): string {
  return renderBanner(section, ctx);
}
