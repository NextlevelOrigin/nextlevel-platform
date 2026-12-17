/**
 * Novo Motor de Temas — Seções disponíveis
 * Cada seção é autônoma e pode ser ativada/desativada independentemente.
 * Conecta com editor, banners e vitrines.
 */

import type { Section } from "./types";

/** Registro de seções disponíveis no motor. */
export interface SectionDefinition {
  type: string;
  label: string;
  region: "header" | "content" | "footer" | "announcement-bar";
  pages: ("home" | "product" | "collection" | "cart" | "search")[];
  shopPart: "header" | "menus" | "mobile" | "modules" | "product-box" | "product-page" | "checkout" | "footer" | "banners";
  singleton: boolean;
  maxBlocks?: number;
  description: string;
}

/** Todas as seções do novo motor. */
export const SECTION_REGISTRY: SectionDefinition[] = [
  // --- Topo (header) ---
  {
    type: "header-logo",
    label: "Logo da loja",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "header",
    singleton: true,
    description: "Exibe o logo e nome da loja no topo.",
  },
  {
    type: "header-search",
    label: "Busca",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "header",
    singleton: true,
    description: "Campo de busca por produtos.",
  },
  {
    type: "header-cart",
    label: "Carrinho",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "header",
    singleton: true,
    description: "Ícone e resumo do carrinho de compras.",
  },
  {
    type: "header-whatsapp",
    label: "WhatsApp",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "header",
    singleton: true,
    description: "Botão de contato via WhatsApp.",
  },

  // --- Menus ---
  {
    type: "menu-main",
    label: "Menu principal",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "menus",
    singleton: true,
    description: "Menu de navegação com categorias e links.",
  },
  {
    type: "menu-secondary",
    label: "Menu secundário",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "menus",
    singleton: true,
    description: "Links secundários no rodapé ou topo.",
  },

  // --- Mobile ---
  {
    type: "mobile-hamburger",
    label: "Menu hambúrguer",
    region: "header",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "mobile",
    singleton: true,
    description: "Ícone de menu para dispositivos móveis.",
  },
  {
    type: "mobile-bottom-nav",
    label: "Navegação inferior",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "mobile",
    singleton: true,
    description: "Barra de navegação fixa na parte inferior do celular.",
  },

  // --- Módulos extras ---
  {
    type: "module-trust-bar",
    label: "Barra de confiança",
    region: "content",
    pages: ["home", "product", "collection", "cart"],
    shopPart: "modules",
    singleton: false,
    maxBlocks: 4,
    description: "Selos de segurança, garantia e frete grátis.",
  },
  {
    type: "module-countdown",
    label: "Contagem regressiva",
    region: "content",
    pages: ["home", "collection"],
    shopPart: "modules",
    singleton: true,
    description: "Temporizador para criar urgência de compra.",
  },
  {
    type: "module-discount-badge",
    label: "Selos de desconto",
    region: "content",
    pages: ["home", "collection", "product"],
    shopPart: "modules",
    singleton: false,
    maxBlocks: 20,
    description: "Selos visuais nos produtos com desconto.",
  },
  {
    type: "module-reviews",
    label: "Depoimentos",
    region: "content",
    pages: ["home", "product"],
    shopPart: "modules",
    singleton: false,
    maxBlocks: 10,
    description: "Prova social com depoimentos de clientes.",
  },
  {
    type: "module-faq",
    label: "Perguntas frequentes",
    region: "content",
    pages: ["product", "collection"],
    shopPart: "modules",
    singleton: true,
    description: "FAQ integrado na página.",
  },

  // --- Box do produto ---
  {
    type: "product-box-image",
    label: "Imagem do produto",
    region: "content",
    pages: ["product", "collection"],
    shopPart: "product-box",
    singleton: true,
    description: "Imagem principal com miniaturas opcionais.",
  },
  {
    type: "product-box-price",
    label: "Preço e desconto",
    region: "content",
    pages: ["product", "collection"],
    shopPart: "product-box",
    singleton: true,
    description: "Exibição do preço, preço de comparação e desconto.",
  },
  {
    type: "product-box-description",
    label: "Descrição",
    region: "content",
    pages: ["product"],
    shopPart: "product-box",
    singleton: true,
    description: "Descrição detalhada do produto.",
  },
  {
    type: "product-box-buy-button",
    label: "Botão comprar",
    region: "content",
    pages: ["product", "collection"],
    shopPart: "product-box",
    singleton: true,
    description: "Botão de adicionar ao carrinho ou comprar agora.",
  },
  {
    type: "product-box-variations",
    label: "Variações",
    region: "content",
    pages: ["product"],
    shopPart: "product-box",
    singleton: true,
    description: "Tamanhos, cores e outras variações do produto.",
  },
  {
    type: "product-box-sticky-bar",
    label: "Barra fixa de compra",
    region: "content",
    pages: ["product"],
    shopPart: "product-box",
    singleton: true,
    description: "Barra de compra fixa na parte inferior do celular.",
  },

  // --- Página do produto ---
  {
    type: "product-tabs",
    label: "Abas do produto",
    region: "content",
    pages: ["product"],
    shopPart: "product-page",
    singleton: true,
    maxBlocks: 10,
    description: "Abas para descrição, envio, trocas e especificações.",
  },
  {
    type: "product-related",
    label: "Produtos relacionados",
    region: "content",
    pages: ["product"],
    shopPart: "product-page",
    singleton: true,
    maxBlocks: 8,
    description: "Produtos relacionados para venda cruzada.",
  },
  {
    type: "product-lookbook",
    label: "Lookbook",
    region: "content",
    pages: ["product"],
    shopPart: "product-page",
    singleton: true,
    maxBlocks: 12,
    description: "Produtos em contexto de estilo de vida.",
  },
  {
    type: "product-video",
    label: "Vídeo do produto",
    region: "content",
    pages: ["product"],
    shopPart: "product-page",
    singleton: true,
    description: "Vídeo demonstrativo do produto.",
  },

  // --- Checkout ---
  {
    type: "checkout-address",
    label: "Campos de endereço",
    region: "content",
    pages: ["cart"],
    shopPart: "checkout",
    singleton: true,
    description: "Formulário de endereço de entrega.",
  },
  {
    type: "checkout-payment",
    label: "Métodos de pagamento",
    region: "content",
    pages: ["cart"],
    shopPart: "checkout",
    singleton: true,
    description: "PIX, cartão, boleto e parcelas.",
  },
  {
    type: "checkout-installments",
    label: "Parcelas",
    region: "content",
    pages: ["cart"],
    shopPart: "checkout",
    singleton: true,
    description: "Simulador de parcelamento no cartão.",
  },
  {
    type: "checkout-min-order",
    label: "Pedido mínimo",
    region: "content",
    pages: ["cart"],
    shopPart: "checkout",
    singleton: true,
    description: "Valor mínimo para fechamento do pedido.",
  },

  // --- Rodapé ---
  {
    type: "footer-links",
    label: "Links do rodapé",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "footer",
    singleton: true,
    maxBlocks: 20,
    description: "Links institucionais e de navegação.",
  },
  {
    type: "footer-social",
    label: "Redes sociais",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "footer",
    singleton: true,
    maxBlocks: 10,
    description: "Ícones das redes sociais da loja.",
  },
  {
    type: "footer-contact",
    label: "Contato",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "footer",
    singleton: true,
    description: "Telefone, e-mail e endereço da loja.",
  },
  {
    type: "footer-legal",
    label: "Texto legal",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "footer",
    singleton: true,
    description: "Política de privacidade, termos e copyright.",
  },
  {
    type: "footer-newsletter",
    label: "Newsletter",
    region: "footer",
    pages: ["home", "product", "collection", "cart", "search"],
    shopPart: "footer",
    singleton: true,
    description: "Campo de inscrição na newsletter.",
  },

  // --- Banners por página ---
  {
    type: "banner-hero",
    label: "Banner hero",
    region: "content",
    pages: ["home"],
    shopPart: "banners",
    singleton: false,
    maxBlocks: 6,
    description: "Banner principal em destaque na home.",
  },
  {
    type: "banner-category",
    label: "Banner de categoria",
    region: "content",
    pages: ["collection"],
    shopPart: "banners",
    singleton: false,
    maxBlocks: 4,
    description: "Banner específico para cada categoria.",
  },
  {
    type: "banner-product",
    label: "Banner de produto",
    region: "content",
    pages: ["product"],
    shopPart: "banners",
    singleton: false,
    maxBlocks: 4,
    description: "Banner exibido na página do produto.",
  },
  {
    type: "banner-cart",
    label: "Banner do carrinho",
    region: "content",
    pages: ["cart"],
    shopPart: "banners",
    singleton: false,
    maxBlocks: 2,
    description: "Banner exibido na página do carrinho.",
  },
];

/** Retorna seções disponíveis para uma parte da loja. */
export function getSectionsForPart(shopPart: SectionDefinition["shopPart"]): SectionDefinition[] {
  return SECTION_REGISTRY.filter((s) => s.shopPart === shopPart);
}

/** Retorna seções disponíveis para uma página. */
export function getSectionsForPage(page: string): SectionDefinition[] {
  return SECTION_REGISTRY.filter((s) => s.pages.includes(page as any));
}

/** Busca uma seção por tipo. */
export function getSectionDefinition(type: string): SectionDefinition | undefined {
  return SECTION_REGISTRY.find((s) => s.type === type);
}

/** Retorna todas as seções disponíveis. */
export function getAllSections(): SectionDefinition[] {
  return SECTION_REGISTRY;
}

/** Retorna as partes da loja disponíveis. */
export function getShopParts(): { key: SectionDefinition["shopPart"]; label: string }[] {
  const parts = new Set(SECTION_REGISTRY.map((s) => s.shopPart));
  const labels: Record<string, string> = {
    header: "Topo",
    menus: "Menus",
    mobile: "Mobile",
    modules: "Módulos extras",
    "product-box": "Box do produto",
    "product-page": "Página do produto",
    checkout: "Checkout",
    footer: "Rodapé",
    banners: "Banners",
  };
  return Array.from(parts).map((key) => ({ key, label: labels[key] ?? key }));
}
