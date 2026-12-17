/**
 * Novo Motor de Temas — Presets (opções pré-configuradas)
 * Cada canto da loja vem com presets prontos para facilitar a escolha do usuário.
 */

import type { PresetOption, ShopPart } from "./types";

/** Todos os presets disponíveis, organizados por parte da loja. */
export const PRESETS: Record<ShopPart, PresetOption[]> = {
  header: [
    {
      key: "header-moderno",
      label: "Moderno",
      description: "Topo limpo com cores sólidas, ícones minimalistas e navegação simples.",
      settings: {
        layout: "modern",
        height: 64,
        background: "#ffffff",
        textColor: "#0f172a",
        accentColor: "#2563eb",
        showLogo: true,
        showSearch: true,
        showCart: true,
        showWhatsApp: false,
        showIcons: true,
      },
    },
    {
      key: "header-classico",
      label: "Clássico",
      description: "Topo tradicional com destaque para o nome da loja e menu centralizado.",
      settings: {
        layout: "classic",
        height: 80,
        background: "#f8fafc",
        textColor: "#1e293b",
        accentColor: "#0f172a",
        showLogo: true,
        showSearch: false,
        showCart: true,
        showWhatsApp: false,
        showIcons: false,
      },
    },
    {
      key: "header-minimalista",
      label: "Minimalista",
      description: "Apenas o essencial: logo, menu e carrinho, sem distrações.",
      settings: {
        layout: "minimal",
        height: 56,
        background: "#ffffff",
        textColor: "#000000",
        accentColor: "#000000",
        showLogo: true,
        showSearch: false,
        showCart: true,
        showWhatsApp: false,
        showIcons: false,
      },
    },
    {
      key: "header-tecnologia",
      label: "Tecnologia",
      description: "Topo escuro com destaque azul-tech, ideal para lojas de eletrônicos.",
      settings: {
        layout: "tech",
        height: 72,
        background: "#0b0f17",
        textColor: "#ffffff",
        accentColor: "#2563eb",
        showLogo: true,
        showSearch: true,
        showCart: true,
        showWhatsApp: true,
        showIcons: true,
      },
    },
  ],
  menus: [
    {
      key: "menu-horizontal",
      label: "Horizontal",
      description: "Menu principal em linha, ideal para poucos itens.",
      settings: {
        orientation: "horizontal",
        align: "center",
        dropdown: "hover",
        activeColor: "#2563eb",
        inactiveColor: "#64748b",
      },
    },
    {
      key: "menu-vertical",
      label: "Vertical",
      description: "Menu na barra lateral, ideal para muitas categorias.",
      settings: {
        orientation: "vertical",
        align: "left",
        dropdown: "click",
        activeColor: "#2563eb",
        inactiveColor: "#64748b",
      },
    },
    {
      key: "menu-mega",
      label: "Mega-menu",
      description: "Menu expandido com imagens e subcategorias visíveis.",
      settings: {
        orientation: "horizontal",
        align: "full",
        dropdown: "click",
        activeColor: "#2563eb",
        inactiveColor: "#64748b",
        showImages: true,
      },
    },
    {
      key: "menu-hamburger",
      label: "Hamburger",
      description: "Ícone de menu que se expande, ideal para mobile-first.",
      settings: {
        orientation: "horizontal",
        align: "right",
        dropdown: "click",
        activeColor: "#2563eb",
        inactiveColor: "#64748b",
        hamburgerOnly: true,
      },
    },
  ],
  mobile: [
    {
      key: "mobile-compacto",
      label: "Compacto",
      description: "Navegação enxuta para telas pequenas.",
      settings: {
        navStyle: "compact",
        bottomBar: false,
        iconOnly: false,
        hamburgerMenu: true,
      },
    },
    {
      key: "mobile-expandido",
      label: "Expandido",
      description: "Menu completo com todas as opções visíveis.",
      settings: {
        navStyle: "expanded",
        bottomBar: false,
        iconOnly: false,
        hamburgerMenu: false,
      },
    },
    {
      key: "mobile-somente-icones",
      label: "Somente ícones",
      description: "Navegação apenas por ícones, economizando espaço.",
      settings: {
        navStyle: "icons",
        bottomBar: false,
        iconOnly: true,
        hamburgerMenu: false,
      },
    },
    {
      key: "mobile-bottom-bar",
      label: "Bottom-bar",
      description: "Barra de navegação fixa na parte inferior do celular.",
      settings: {
        navStyle: "bottom",
        bottomBar: true,
        iconOnly: false,
        hamburgerMenu: false,
      },
    },
  ],
  modules: [
    {
      key: "modulo-confianca",
      label: "Confiança",
      description: "Selos de segurança, garantia e frete grátis para gerar confiança.",
      settings: {
        showSecurity: true,
        showGuarantee: true,
        showFreeShipping: true,
        showReviews: false,
        position: "top",
      },
    },
    {
      key: "modulo-promocao",
      label: "Promoção",
      description: "Contagem regressiva e selos de oferta para criar urgência.",
      settings: {
        showSecurity: false,
        showGuarantee: false,
        showFreeShipping: false,
        showReviews: false,
        showCountdown: true,
        showDiscountBadge: true,
        position: "hero",
      },
    },
    {
      key: "modulo-social",
      label: "Social",
      description: "Depoimentos de clientes e provas sociais.",
      settings: {
        showSecurity: false,
        showGuarantee: false,
        showFreeShipping: false,
        showReviews: true,
        showCountdown: false,
        showDiscountBadge: false,
        position: "bottom",
      },
    },
    {
      key: "modulo-informativo",
      label: "Informativo",
      description: "FAQ, dúvidas frequentes e informações de entrega.",
      settings: {
        showSecurity: false,
        showGuarantee: true,
        showFreeShipping: true,
        showReviews: true,
        showFaq: true,
        position: "footer",
      },
    },
  ],
  "product-box": [
    {
      key: "box-destaque",
      label: "Destaque",
      description: "Produto em destaque com imagem grande e preço em evidência.",
      settings: {
        imagePosition: "left",
        showPrice: true,
        showDiscount: true,
        showAddToCart: true,
        showVariations: true,
        stickyBuyBar: false,
      },
    },
    {
      key: "box-grid",
      label: "Grid",
      description: "Grade de produtos com imagens uniformes.",
      settings: {
        imagePosition: "top",
        showPrice: true,
        showDiscount: false,
        showAddToCart: false,
        showVariations: false,
        stickyBuyBar: false,
      },
    },
    {
      key: "box-lista",
      label: "Lista",
      description: "Lista simples com nome, preço e descrição curta.",
      settings: {
        imagePosition: "none",
        showPrice: true,
        showDiscount: true,
        showAddToCart: true,
        showVariations: false,
        stickyBuyBar: false,
      },
    },
    {
      key: "box-cartao-rapido",
      label: "Cartão rápido",
      description: "Cartão compacto com compra rápida em um clique.",
      settings: {
        imagePosition: "top",
        showPrice: true,
        showDiscount: true,
        showAddToCart: true,
        showVariations: false,
        stickyBuyBar: true,
        quickBuy: true,
      },
    },
  ],
  "product-page": [
    {
      key: "pagina-padrao",
      label: "Padrão",
      description: "Página de produto com descrição, preço e botão comprar.",
      settings: {
        tabs: ["descrição"],
        showRelated: true,
        showLookbook: false,
        showVideo: false,
        stickyBuyBar: false,
      },
    },
    {
      key: "pagina-editorial",
      label: "Editorial",
      description: "Página com foco em imagem e storytelling da marca.",
      settings: {
        tabs: ["descrição", "detalhes"],
        showRelated: false,
        showLookbook: true,
        showVideo: false,
        stickyBuyBar: false,
      },
    },
    {
      key: "pagina-lookbook",
      label: "Lookbook",
      description: "Produtos em contexto com imagens de estilo de vida.",
      settings: {
        tabs: ["descrição", "lookbook"],
        showRelated: true,
        showLookbook: true,
        showVideo: false,
        stickyBuyBar: false,
      },
    },
    {
      key: "pagina-tecnico",
      label: "Técnico",
      description: "Página com especificações, abas de envio e trocas detalhadas.",
      settings: {
        tabs: ["descrição", "envio", "trocas", "especificações"],
        showRelated: true,
        showLookbook: false,
        showVideo: true,
        stickyBuyBar: true,
      },
    },
  ],
  checkout: [
    {
      key: "checkout-simples",
      label: "Simples",
      description: "Apenas endereço e pagamento, sem enrolação.",
      settings: {
        fields: ["name", "email", "phone", "cep", "payment"],
        showInstallments: true,
        showPix: true,
        showCard: true,
        showBoleto: false,
      },
    },
    {
      key: "checkout-completo",
      label: "Completo",
      description: "Todos os campos, incluindo CPF/CNPJ, endereço completo e notas.",
      settings: {
        fields: ["name", "email", "phone", "document", "cep", "address", "number", "complement", "neighborhood", "city", "state", "payment"],
        showInstallments: true,
        showPix: true,
        showCard: true,
        showBoleto: true,
      },
    },
    {
      key: "checkout-expresso",
      label: "Expresso",
      description: "Checkout rápido com poucos campos para conversão alta.",
      settings: {
        fields: ["email", "phone", "cep", "payment"],
        showInstallments: true,
        showPix: true,
        showCard: true,
        showBoleto: false,
      },
    },
    {
      key: "checkout-b2b",
      label: "B2B",
      description: "Checkout para atacado com CNPJ, inscrição estadual e pedido mínimo.",
      settings: {
        fields: ["companyName", "document", "email", "phone", "cep", "address", "payment"],
        showInstallments: true,
        showPix: true,
        showCard: true,
        showBoleto: true,
        showMinOrder: true,
      },
    },
  ],
  footer: [
    {
      key: "footer-institucional",
      label: "Institucional",
      description: "Rodapé com links da empresa, contato e texto legal.",
      settings: {
        showLinks: true,
        showSocial: false,
        showContact: true,
        showLegal: true,
        showNewsletter: false,
      },
    },
    {
      key: "footer-minimal",
      label: "Minimal",
      description: "Apenas o essencial: contato e copyright.",
      settings: {
        showLinks: false,
        showSocial: false,
        showContact: true,
        showLegal: true,
        showNewsletter: false,
      },
    },
    {
      key: "footer-comercial",
      label: "Comercial",
      description: "Rodapé com categorias, promoções e newsletter.",
      settings: {
        showLinks: true,
        showSocial: true,
        showContact: true,
        showLegal: false,
        showNewsletter: true,
      },
    },
    {
      key: "footer-extenso",
      label: "Extenso",
      description: "Rodapé completo com tudo: links, sociais, contato, legal e newsletter.",
      settings: {
        showLinks: true,
        showSocial: true,
        showContact: true,
        showLegal: true,
        showNewsletter: true,
      },
    },
  ],
  banners: [
    {
      key: "banner-carrossel",
      label: "Carrossel",
      description: "Múltiplos banners que rotacionam automaticamente.",
      settings: {
        type: "carousel",
        slides: 3,
        autoplay: true,
        interval: 5000,
        showDots: true,
      },
    },
    {
      key: "banner-grade",
      label: "Grade",
      description: "Banners organizados em grade (2×2 ou 3×3).",
      settings: {
        type: "grid",
        columns: 2,
        rows: 2,
        autoplay: false,
      },
    },
    {
      key: "banner-destaque-unico",
      label: "Destaque único",
      description: "Um banner principal em destaque na página.",
      settings: {
        type: "single",
        slides: 1,
        autoplay: false,
      },
    },
    {
      key: "banner-sem-banner",
      label: "Sem banner",
      description: "Nenhum banner exibido nesta página.",
      settings: {
        type: "none",
        slides: 0,
        autoplay: false,
      },
    },
  ],
};

/** Retorna os presets disponíveis para uma parte da loja. */
export function getPresetsForPart(part: ShopPart): PresetOption[] {
  return PRESETS[part] ?? [];
}

/** Retorna um preset específico por parte e chave. */
export function getPreset(part: ShopPart, presetKey: string): PresetOption | null {
  return (PRESETS[part] ?? []).find((p) => p.key === presetKey) ?? null;
}

/** Retorna o preset padrão (primeiro) para uma parte da loja. */
export function getDefaultPreset(part: ShopPart): PresetOption | null {
  const presets = PRESETS[part] ?? [];
  return presets.length > 0 ? presets[0] ?? null : null;
}
