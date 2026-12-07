(function () {
  'use strict';

  var STORE_DATA = window.LF_STORE_DATA || {};
  var MIN_WHOLESALE_ORDER = 500.00;
  var EXCURSION_FIXED_FEE = 50.00;
  var WHATSAPP_PHONE = (STORE_DATA.whatsapp || '5511941633552').replace(/\D/g, '') || '5511941633552';
  var MEDIA_STORAGE_KEY = 'lf_brand_media_v1';
  var CART_STORAGE_KEY = 'lf_cart_v1_' + (STORE_DATA.slug || 'default');

  // Quick quantity shortcuts (10 un, 25 un, 50 un) — NO DISCOUNT, strictly speed up adding units
  var QUICK_QTY_SHORTCUTS = [10, 25, 50];

  // Default Brand & Hero Banners Configuration (Editable directly by the client in the UI)
  var DEFAULT_BRAND_MEDIA = {
    logoUrl: (STORE_DATA.logoUrl || '').trim(),
    logoHeight: 40,
    storeTagline: STORE_DATA.tagline || 'LOJA L2099 • BRÁS SP',
    autoPlayMs: 12000,
    banners: [
      {
        id: 'banner-festas',
        type: 'couple-card',
        badge: 'Campanha de Fim de Ano • Loja L2099 (Brás)',
        title: 'Boas festas com Luis fornecedor',
        subtitle: 'Luis e Andreza desejam excelentes vendas e um fim de ano próspero. Abasteça sua loja com Perfumes Árabes, Cremes Livence, Bodysplash, Smartwatches e Eletrônicos.',
        ctaText: 'Ver Árabes, Cremes & Bodysplash',
        ctaHref: '#dept-arabes',
        secondaryText: 'Smartwatches & Eletrônicos',
        secondaryHref: '#dept-smartwatches',
        desktopImg: '',
        mobileImg: ''
      },
      {
        id: 'banner-arabes',
        type: 'promo-slide',
        badge: 'Alta Saída • Perfumaria & Cosméticos',
        title: 'Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml',
        subtitle: 'Grade aberta a partir de 1 unidade ou atalhos rápidos de 10, 25 e 50 unidades para reposição imediata.',
        ctaText: 'Explorar Perfumes Árabes',
        ctaHref: '#dept-arabes',
        secondaryText: 'Ver Cremes & Bodysplash',
        secondaryHref: '#dept-cremes',
        desktopImg: '',
        mobileImg: ''
      },
      {
        id: 'banner-excursao',
        type: 'promo-slide',
        badge: 'Logística Brás • Circuito de Compras',
        title: 'Entrega em Ônibus de Excursão por R$ 50,00 fixo',
        subtitle: 'Atendimento de segunda a sexta, das 8h às 16h, na Loja L2099 (2º andar, Corredor D Azul — Rua São Caetano, 812).',
        ctaText: 'Conhecer Loja L2099',
        ctaHref: '#unidade-bras',
        secondaryText: 'Falar no WhatsApp',
        secondaryHref: 'https://wa.me/' + WHATSAPP_PHONE,
        desktopImg: '',
        mobileImg: ''
      }
    ]
  };

  function loadBrandMedia() {
    try {
      var raw = localStorage.getItem(MEDIA_STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_BRAND_MEDIA));
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.banners) || parsed.banners.length === 0) {
        return JSON.parse(JSON.stringify(DEFAULT_BRAND_MEDIA));
      }
      if (!parsed.logoUrl && STORE_DATA.logoUrl) {
        parsed.logoUrl = STORE_DATA.logoUrl;
      }
      return parsed;
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_BRAND_MEDIA));
    }
  }

  function saveBrandMedia(mediaObj) {
    try {
      localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(mediaObj));
    } catch (e) {}
  }

  function loadSavedCart() {
    try {
      var raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  // ===== 1. REFERENCE DEPARTMENTS (ÁRABES, CREMES, BODYSPLASH, SMARTWATCHES, ELETRÔNICOS, VARIEDADES) =====
  var REFERENCE_DEPARTMENTS = [
    {
      id: 'dept-arabes',
      key: 'arabes',
      label: 'Perfumes Árabes',
      subtitle: 'Perfumes Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml com alto giro nas festas.',
      subcategories: ['Todos', 'Árabes 1 Linha', 'Árabes Originais', '30ml', 'Miniaturas 25ml'],
      accent: '#D97706',
      iconType: 'perfume',
      templates: [
        { sku: 'AR-101', name: 'Perfume Árabe 1 Linha Oud Imperial 100ml', sub: 'Árabes 1 Linha', baseCost: 58.00, resale: 149.90, badge: 'Giro de Festas', badgeStyle: 'giro', icon: 'perfume', desc: 'Fragrância oriental amadeirada e especiada com frasco de luxo e excelente apresentação para presentes.' },
        { sku: 'AR-102', name: 'Perfume Árabe Original Lattafa Velvet Gold 100ml', sub: 'Árabes Originais', baseCost: 118.00, resale: 249.90, badge: 'Original Lacrado', badgeStyle: 'reposicao', icon: 'perfume', desc: 'Perfumaria árabe original importada com fixação prolongada e alta procura na vitrine.' },
        { sku: 'AR-103', name: 'Perfume Árabe 30ml Bolso Edição Especial', sub: '30ml', baseCost: 26.00, resale: 69.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'perfume', desc: 'Frasco compacto de 30ml ideal para pronta entrega, kits festivos e revenda rápida.' },
        { sku: 'AR-104', name: 'Miniatura Perfume Árabe 25ml Coleção Luxo', sub: 'Miniaturas 25ml', baseCost: 19.50, resale: 54.90, badge: 'Caixa Pronta', badgeStyle: 'caixa', icon: 'perfume', desc: 'Miniatura de 25ml perfeita para lembranças, combos de fim de ano e venda por impulso.' }
      ]
    },
    {
      id: 'dept-cremes',
      key: 'cremes',
      label: 'Cremes & Hidratantes',
      subtitle: 'Creme Livence e hidratantes corporais de alta saída para revenda avulsa ou em kits.',
      subcategories: ['Todos', 'Creme Livence', 'Hidratantes Corporais', 'Kits Presente'],
      accent: '#059669',
      iconType: 'cream',
      templates: [
        { sku: 'CR-201', name: 'Creme Livence Hidratante Nutritivo 200g', sub: 'Creme Livence', baseCost: 18.00, resale: 49.90, badge: 'Giro Rápido', badgeStyle: 'giro', icon: 'cream', desc: 'Creme Livence com textura encorpada, toque aveludado e ótima aceitação no varejo e atacarejo.' },
        { sku: 'CR-202', name: 'Creme Livence Baunilha & Âmbar 200g', sub: 'Creme Livence', baseCost: 19.00, resale: 52.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'cream', desc: 'Perfumação envolvente da linha Livence ideal para compor kits com bodysplash.' },
        { sku: 'CR-203', name: 'Hidratante Corporal Perfumado Flor do Oriente', sub: 'Hidratantes Corporais', baseCost: 15.50, resale: 42.90, badge: 'Reposição Brás', badgeStyle: 'reposicao', icon: 'cream', desc: 'Hidratação diária de rápida absorção com ótimo custo unitário para o revendedor.' },
        { sku: 'CR-204', name: 'Kit Creme + Hidratante Festivo', sub: 'Kits Presente', baseCost: 31.00, resale: 79.90, badge: 'Caixa Pronta', badgeStyle: 'caixa', icon: 'cream', desc: 'Dupla pronta para aumentar o ticket médio no período de festas e datas comemorativas.' }
      ]
    },
    {
      id: 'dept-bodysplash',
      key: 'bodysplash',
      label: 'Bodysplash',
      subtitle: 'Bodysplashes 1 Linha e Victoria\'s Secret com fragrâncias doces, florais e frescas.',
      subcategories: ['Todos', 'Bodysplash 1 Linha', 'Victoria\'s Secret'],
      accent: '#2563EB',
      iconType: 'splash',
      templates: [
        { sku: 'BS-301', name: 'Bodysplash 1 Linha Vanilla & Caramelo 250ml', sub: 'Bodysplash 1 Linha', baseCost: 16.50, resale: 44.90, badge: 'Giro Rápido', badgeStyle: 'giro', icon: 'splash', desc: 'Bodysplash 1 Linha com fragrância adocicada marcante e excelente margem de revenda.' },
        { sku: 'BS-302', name: 'Bodysplash 1 Linha Fresh Floral 250ml', sub: 'Bodysplash 1 Linha', baseCost: 16.00, resale: 42.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'splash', desc: 'Aroma leve e refrescante para o dia a dia, com forte saída em lojas e revendedores.' },
        { sku: 'BS-303', name: 'Bodysplash Victoria\'s Secret Pure Seduction 250ml', sub: 'Victoria\'s Secret', baseCost: 68.00, resale: 149.90, badge: 'Destaque', badgeStyle: 'reposicao', icon: 'splash', desc: 'Clássico Victoria\'s Secret de altíssima procura para presente e vitrine.' },
        { sku: 'BS-304', name: 'Bodysplash Victoria\'s Secret Bare Vanilla 250ml', sub: 'Victoria\'s Secret', baseCost: 69.00, resale: 154.90, badge: 'Giro de Festas', badgeStyle: 'giro', icon: 'splash', desc: 'Fragrância icônica Victoria\'s Secret com saída constante durante todo o ano.' }
      ]
    },
    {
      id: 'dept-smartwatches',
      key: 'smartwatches',
      label: 'Smartwatches & Relógios',
      subtitle: 'Relógios inteligentes e pulseiras com alta margem para lojistas e revendedores.',
      subcategories: ['Todos', 'Linha Ultra', 'AMOLED Slim', 'Pulseiras'],
      accent: '#0284C7',
      iconType: 'watch',
      templates: [
        { sku: 'SW-401', name: 'Smartwatch Ultra S9 49mm + 2 Pulseiras', sub: 'Linha Ultra', baseCost: 62.00, resale: 159.90, badge: 'Giro Rápido', badgeStyle: 'giro', icon: 'watch', desc: 'Caixa 49mm com duas pulseiras, chamadas Bluetooth e carregamento por indução.' },
        { sku: 'SW-402', name: 'Smartwatch AMOLED Slim Dourado', sub: 'AMOLED Slim', baseCost: 66.00, resale: 164.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'watch', desc: 'Acabamento elegante acompanhado de pulseira metálica e pulseira esportiva.' },
        { sku: 'SW-403', name: 'Smartband Fit Esportiva', sub: 'AMOLED Slim', baseCost: 34.00, resale: 84.90, badge: 'Reposição Brás', badgeStyle: 'reposicao', icon: 'watch', desc: 'Leve e versátil para pronta entrega com excelente giro no balcão.' },
        { sku: 'SW-404', name: 'Kit Pulseiras Silicone Sortidas', sub: 'Pulseiras', baseCost: 14.00, resale: 39.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'watch', desc: 'Ideal para venda casada junto com smartwatches.' }
      ]
    },
    {
      id: 'dept-eletronicos',
      key: 'eletronicos',
      label: 'Eletrônicos, Áudio & Energia',
      subtitle: 'Fones Bluetooth, caixas de som, carregadores turbo e cabos reforçados.',
      subcategories: ['Todos', 'Áudio & Fones', 'Carregadores', 'Cabos & Powerbank'],
      accent: '#4F46E5',
      iconType: 'audio',
      templates: [
        { sku: 'EL-501', name: 'Fone Bluetooth TWS Visor LED', sub: 'Áudio & Fones', baseCost: 44.00, resale: 114.90, badge: 'Giro Rápido', badgeStyle: 'giro', icon: 'audio', desc: 'Estojo com indicador digital de carga e conexão rápida.' },
        { sku: 'EL-502', name: 'Caixa de Som Portátil Bass 20W', sub: 'Áudio & Fones', baseCost: 79.00, resale: 189.90, badge: 'Giro de Festas', badgeStyle: 'giro', icon: 'audio', desc: 'Som potente portátil com Bluetooth e pareamento estéreo.' },
        { sku: 'EL-503', name: 'Fonte Carregadora Turbo 35W USB-C', sub: 'Carregadores', baseCost: 27.50, resale: 74.90, badge: 'Reposição Brás', badgeStyle: 'reposicao', icon: 'charger', desc: 'Carregamento rápido e seguro para smartphones.' },
        { sku: 'EL-504', name: 'Cabo Reforçado Trançado 2m', sub: 'Cabos & Powerbank', baseCost: 11.00, resale: 32.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'charger', desc: 'Alta resistência para reposição diária.' }
      ]
    },
    {
      id: 'dept-utilidades',
      key: 'utilidades',
      label: 'Variedades & Presentes',
      subtitle: 'Itens de alta aceitação para completar o mix de fim de ano da sua loja.',
      subcategories: ['Todos', 'Casa & Mesa', 'Portáteis', 'Presentes'],
      accent: '#0D9488',
      iconType: 'gadget',
      templates: [
        { sku: 'VR-601', name: 'Mini Impressora Térmica Portátil', sub: 'Portáteis', baseCost: 56.00, resale: 139.90, badge: 'Giro Rápido', badgeStyle: 'giro', icon: 'gadget', desc: 'Compacta e prática, acompanha bobina térmica.' },
        { sku: 'VR-602', name: 'Umidificador Luminária LED 3D', sub: 'Casa & Mesa', baseCost: 33.00, resale: 84.90, badge: 'Alta Margem', badgeStyle: 'margem', icon: 'gadget', desc: 'Iluminação suave e névoa contínua para ambientes.' },
        { sku: 'VR-603', name: 'Tripé Bastão com Luz LED', sub: 'Presentes', baseCost: 27.00, resale: 69.90, badge: 'Reposição Brás', badgeStyle: 'reposicao', icon: 'gadget', desc: 'Haste extensível com controle Bluetooth e luz auxiliar.' },
        { sku: 'VR-604', name: 'Aspirador Portátil Sem Fio', sub: 'Casa & Mesa', baseCost: 38.00, resale: 94.90, badge: 'Giro de Festas', badgeStyle: 'giro', icon: 'gadget', desc: 'Prático para carro, bancada e limpeza rápida.' }
      ]
    }
  ];

  // Generate 24 distinct reference products per department (144 SKUs total) for fallback
  var REFERENCE_PRODUCTS = [];
  REFERENCE_DEPARTMENTS.forEach(function (dept) {
    for (var i = 0; i < 24; i++) {
      var tpl = dept.templates[i % dept.templates.length];
      var edition = Math.floor(i / dept.templates.length) + 1;
      var stepCost = Number((tpl.baseCost + (i % 4) * 1.2).toFixed(2));
      var stepResale = Number((tpl.resale + (i % 4) * 3.0).toFixed(2));
      var skuCode = tpl.sku + '-' + String(i + 1).padStart(2, '0');
      var modelSuffix = edition === 1 ? '' : ' • Edição ' + edition;

      REFERENCE_PRODUCTS.push({
        id: dept.key + '-' + (i + 1),
        sku: skuCode,
        deptKey: dept.key,
        deptLabel: dept.label,
        sub: tpl.sub,
        name: tpl.name + modelSuffix,
        baseCost: stepCost,
        resale: stepResale,
        badge: tpl.badge,
        badgeStyle: tpl.badgeStyle,
        icon: tpl.icon,
        accent: dept.accent,
        desc: tpl.desc,
        imageUrl: ''
      });
    }
  });

  function classifyDbDepartment(catName, prodName) {
    var hay = ((catName || '') + ' ' + (prodName || '')).toLowerCase();
    if (/arabe|árabe|perfume|oud|lattafa|miniatura|30ml|25ml/.test(hay)) return 'arabes';
    if (/creme|hidratante|livence/.test(hay)) return 'cremes';
    if (/splash|body\s?splash|victoria/.test(hay)) return 'bodysplash';
    if (/smartwatch|rel[oó]gio|pulseira|watch|smartband/.test(hay)) return 'smartwatches';
    if (/eletr[oô]nico|fone|[aá]udio|caixa de som|carregador|cabo|power\s?bank|tws|usb/.test(hay)) return 'eletronicos';
    return 'utilidades';
  }

  function buildCatalogFromDatabaseOrFallback() {
    var dbProducts = Array.isArray(STORE_DATA.products) ? STORE_DATA.products : [];
    var dbCategories = Array.isArray(STORE_DATA.categories) ? STORE_DATA.categories : [];
    if (dbProducts.length === 0) {
      return {
        departments: REFERENCE_DEPARTMENTS,
        products: REFERENCE_PRODUCTS,
        usingFallback: true
      };
    }

    var catById = {};
    dbCategories.forEach(function (c) {
      catById[c.id] = c.name;
    });

    var deptMap = {};
    REFERENCE_DEPARTMENTS.forEach(function (d) {
      deptMap[d.key] = {
        id: d.id,
        key: d.key,
        label: d.label,
        subtitle: d.subtitle,
        subcategories: ['Todos'],
        accent: d.accent,
        iconType: d.iconType
      };
    });

    var iconByDept = {
      arabes: 'perfume',
      cremes: 'cream',
      bodysplash: 'splash',
      smartwatches: 'watch',
      eletronicos: 'audio',
      utilidades: 'gadget'
    };

    var mappedProducts = dbProducts.map(function (p, idx) {
      var catName = catById[p.category_id] || 'Catálogo';
      var deptKey = classifyDbDepartment(catName, p.name);
      var dept = deptMap[deptKey];
      if (dept.subcategories.indexOf(catName) === -1) {
        dept.subcategories.push(catName);
      }

      var rawCents = parseInt(p.price, 10) || 0;
      var baseCost = rawCents > 0 ? Number((rawCents / 100).toFixed(2)) : 19.90;
      var compareCents = p.compare_at_price ? parseInt(p.compare_at_price, 10) : 0;
      var resale = compareCents > rawCents
        ? Number((compareCents / 100).toFixed(2))
        : Number((baseCost * 2.3).toFixed(2));
      var imgUrl = p.featured_image && p.featured_image.url ? p.featured_image.url : '';

      return {
        id: String(p.id),
        sku: String(p.id).slice(0, 8).toUpperCase() || ('LF-' + (idx + 1)),
        deptKey: deptKey,
        deptLabel: dept.label,
        sub: catName,
        name: p.name,
        baseCost: baseCost,
        resale: resale,
        badge: p.discount_percent > 0 ? ('-' + p.discount_percent + '%') : (p.available === false ? 'Sob Consulta' : 'Pronta Entrega'),
        badgeStyle: p.discount_percent > 0 ? 'margem' : (p.available === false ? 'caixa' : 'giro'),
        icon: iconByDept[deptKey] || 'gadget',
        accent: dept.accent,
        desc: p.description || 'Produto disponível no atacado e atacarejo da Loja L2099 (Brás - SP).',
        imageUrl: imgUrl,
        url: p.url || ''
      };
    });

    var activeDepartments = REFERENCE_DEPARTMENTS
      .map(function (d) { return deptMap[d.key]; })
      .filter(function (d) {
        return mappedProducts.some(function (mp) { return mp.deptKey === d.key; });
      });

    return {
      departments: activeDepartments.length > 0 ? activeDepartments : REFERENCE_DEPARTMENTS,
      products: mappedProducts,
      usingFallback: false
    };
  }

  var catalogSource = buildCatalogFromDatabaseOrFallback();
  var DEPARTMENTS = catalogSource.departments;
  var PRODUCTS = catalogSource.products;

  var CROSS_SELL_MAP = {
    'arabes': ['bodysplash-1', 'cremes-1', 'arabes-4', 'bodysplash-3'],
    'cremes': ['bodysplash-1', 'arabes-3', 'cremes-2', 'bodysplash-2'],
    'bodysplash': ['cremes-1', 'arabes-4', 'bodysplash-2', 'cremes-2'],
    'smartwatches': ['eletronicos-3', 'eletronicos-4', 'arabes-3', 'cremes-1'],
    'eletronicos': ['eletronicos-4', 'eletronicos-3', 'smartwatches-3', 'arabes-4'],
    'utilidades': ['eletronicos-3', 'cremes-1', 'bodysplash-1', 'arabes-4']
  };

  // ===== 2. STATE (NO DISCOUNT ON 10/25/50 SHORTCUTS; DEFAULT 1 UN WHEN UNSELECTED) =====
  var STATE = {
    brandMedia: loadBrandMedia(),
    activeSlide: 0,
    heroPaused: false,
    heroProgress: 0,
    viewModeByDept: {
      'arabes': 'grid',
      'cremes': 'grid',
      'bodysplash': 'grid',
      'smartwatches': 'grid',
      'eletronicos': 'grid',
      'utilidades': 'grid'
    },
    subfilterByDept: {
      'arabes': 'Todos',
      'cremes': 'Todos',
      'bodysplash': 'Todos',
      'smartwatches': 'Todos',
      'eletronicos': 'Todos',
      'utilidades': 'Todos'
    },
    carouselPausedByDept: {},
    selectedQtyShortcutByProd: {},
    searchQuery: '',
    cart: loadSavedCart(),
    deliveryMethod: 'excursao'
  };

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function getProductById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    for (var j = 0; j < REFERENCE_PRODUCTS.length; j++) {
      if (REFERENCE_PRODUCTS[j].id === id) return REFERENCE_PRODUCTS[j];
    }
    return PRODUCTS[0] || REFERENCE_PRODUCTS[0];
  }

  function getStandardUnitPrice(product) {
    return product.baseCost;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===== 3. RENDER DYNAMIC HEADER LOGO & INTERACTIVE HERO CAROUSEL =====
  function renderDefaultLogoLockup(gradId) {
    return (
      '<svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + gradId + '" x1="4" y1="38" x2="40" y2="6" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#1D4ED8"/>' +
            '<stop offset="55%" stop-color="#38BDF8"/>' +
            '<stop offset="100%" stop-color="#93C5FD"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="1.5" y="1.5" width="41" height="41" rx="11" fill="#0F172A" stroke="#1E3A8A" stroke-width="1.5"/>' +
        '<path d="M9 31C14 34 25 32 33 21" stroke="url(#' + gradId + ')" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M13 24V13h10l-3.5 3.5L26 23l-4.5 4.5-6.5-6.5L13 24Z" fill="url(#' + gradId + ')"/>' +
        '<path d="M25 11h9v9l-3-3-6 6-3-3 6-6-3-3Z" fill="#E2E8F0"/>' +
      '</svg>' +
      '<div class="lf-brand-wordmark">' +
        '<span class="lf-brand-title">LUIS FORNECEDOR</span>' +
        '<span class="lf-brand-sub">' + escapeHtml(STATE.brandMedia.storeTagline || 'LOJA L2099 • BRÁS SP') + '</span>' +
      '</div>'
    );
  }

  function renderHeaderLogo() {
    var mount = document.getElementById('header-brand-mount');
    if (!mount) return;
    var url = (STATE.brandMedia.logoUrl || '').trim();
    var h = Math.max(26, Math.min(64, parseInt(STATE.brandMedia.logoHeight, 10) || 40));
    mount.style.setProperty('--lf-logo-h', h + 'px');

    if (url) {
      mount.innerHTML =
        '<img src="' + escapeHtml(url) + '" alt="Luis Fornecedor" class="lf-brand-custom-img" id="header-custom-logo-img">' +
        '<div class="lf-brand-wordmark hidden sm:flex">' +
          '<span class="lf-brand-sub">' + escapeHtml(STATE.brandMedia.storeTagline || 'LOJA L2099 • BRÁS SP') + '</span>' +
        '</div>';
      var imgEl = document.getElementById('header-custom-logo-img');
      if (imgEl) {
        imgEl.onerror = function () {
          mount.innerHTML = renderDefaultLogoLockup('lfArrowGradFallback');
        };
      }
    } else {
      mount.innerHTML = renderDefaultLogoLockup('lfArrowGradTop');
    }
  }

  function renderCouplePortraitSvg() {
    return (
      '<svg viewBox="0 0 640 420" width="640" height="420" fill="none" role="img" aria-label="Luis e Andreza na Loja L2099 — Boas festas com Luis fornecedor">' +
        '<defs>' +
          '<linearGradient id="lfFestBg" x1="0" y1="0" x2="640" y2="420" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#090E1A"/>' +
            '<stop offset="55%" stop-color="#132238"/>' +
            '<stop offset="100%" stop-color="#0B1324"/>' +
          '</linearGradient>' +
          '<radialGradient id="lfFestGlow" cx="50%" cy="35%" r="55%">' +
            '<stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>' +
            '<stop offset="70%" stop-color="#F59E0B" stop-opacity="0.10"/>' +
            '<stop offset="100%" stop-color="#090E1A" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="lfShirtGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#1E293B"/>' +
            '<stop offset="100%" stop-color="#090D16"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="640" height="420" rx="20" fill="url(#lfFestBg)"/>' +
        '<rect width="640" height="420" rx="20" fill="url(#lfFestGlow)"/>' +
        '<circle cx="96" cy="74" r="2.5" fill="#FBBF24"/>' +
        '<circle cx="548" cy="68" r="3" fill="#FBBF24"/>' +
        '<circle cx="585" cy="138" r="2" fill="#38BDF8"/>' +
        '<circle cx="64" cy="158" r="2" fill="#38BDF8"/>' +
        '<path d="M520 56l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#FDE68A" opacity="0.9"/>' +
        '<path d="M128 52l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5 2.5-5.5Z" fill="#FDE68A" opacity="0.8"/>' +
        '<g id="portrait-luis">' +
          '<path d="M108 420c4-66 42-104 106-104s102 38 106 104H108Z" fill="url(#lfShirtGrad)" stroke="#334155" stroke-width="2"/>' +
          '<path d="M256 356l10-8v16l-10-8Z" fill="#38BDF8"/>' +
          '<text x="270" y="359" fill="#93C5FD" font-size="9" font-weight="800" font-family="Inter,sans-serif">LUIS</text>' +
          '<rect x="193" y="246" width="42" height="44" rx="14" fill="#B67B56"/>' +
          '<ellipse cx="214" cy="196" rx="58" ry="68" fill="#C48862"/>' +
          '<path d="M156 186c0-42 26-66 60-66 35 0 58 24 58 66-7-15-20-23-36-25-14-2-28 4-42 12-16 9-29 14-40 13Z" fill="#18181B"/>' +
          '<path d="M196 226c6-4 12-4 18-4s12 0 18 4c-6 3-12 3-18 3s-12 0-18-3Z" fill="#27272A"/>' +
          '<circle cx="194" cy="192" r="5" fill="#1E1B18"/>' +
          '<circle cx="234" cy="192" r="5" fill="#1E1B18"/>' +
          '<path d="M196 236c11 10 25 10 36 0" stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round"/>' +
        '</g>' +
        '<g id="portrait-andreza">' +
          '<path d="M322 420c4-62 42-98 104-98s100 36 104 98H322Z" fill="url(#lfShirtGrad)" stroke="#334155" stroke-width="2"/>' +
          '<path d="M468 354l9-7v14l-9-7Z" fill="#38BDF8"/>' +
          '<text x="481" y="357" fill="#93C5FD" font-size="9" font-weight="800" font-family="Inter,sans-serif">LUIS</text>' +
          '<path d="M362 184c0-48 28-74 64-74 37 0 64 26 64 74 0 38-10 74-24 98h-80c-14-24-24-60-24-98Z" fill="#78472A"/>' +
          '<rect x="406" y="246" width="40" height="42" rx="14" fill="#C68B65"/>' +
          '<ellipse cx="426" cy="196" rx="54" ry="64" fill="#D29872"/>' +
          '<path d="M372 182c4-36 28-58 56-58 28 0 50 20 54 58-12-18-26-26-44-26-18 0-34 9-46 26h-20Z" fill="#8C5432"/>' +
          '<rect x="386" y="180" width="34" height="24" rx="7" fill="rgba(255,255,255,0.08)" stroke="#0F172A" stroke-width="3"/>' +
          '<rect x="432" y="180" width="34" height="24" rx="7" fill="rgba(255,255,255,0.08)" stroke="#0F172A" stroke-width="3"/>' +
          '<path d="M420 190h12" stroke="#0F172A" stroke-width="3"/>' +
          '<circle cx="403" cy="192" r="4" fill="#1E1B18"/>' +
          '<circle cx="449" cy="192" r="4" fill="#1E1B18"/>' +
          '<path d="M410 232c10 9 22 9 32 0" stroke="#7F1D1D" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="371" cy="224" r="6" fill="#FBBF24"/>' +
          '<circle cx="481" cy="224" r="6" fill="#FBBF24"/>' +
        '</g>' +
        '<rect x="24" y="362" width="592" height="40" rx="12" fill="rgba(9,14,26,0.88)" stroke="#334155"/>' +
        '<text x="320" y="387" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800" font-family="Inter,sans-serif">Luis &amp; Andreza • Loja L2099 (2º andar, Corredor D Azul — Brás, SP)</text>' +
      '</svg>'
    );
  }

  function renderSlideVisualSvg(slideIndex) {
    if (slideIndex === 1) {
      return (
        '<svg viewBox="0 0 640 420" width="640" height="420" fill="none" role="img" aria-label="Perfumes Árabes, Cremes e Bodysplash">' +
          '<defs><linearGradient id="sl1Bg" x1="0" y1="0" x2="640" y2="420" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0B1120"/><stop offset="100%" stop-color="#1E1B4B"/></linearGradient></defs>' +
          '<rect width="640" height="420" rx="20" fill="url(#sl1Bg)"/>' +
          '<circle cx="320" cy="195" r="145" fill="#F59E0B" opacity="0.14"/>' +
          '<rect x="150" y="125" width="90" height="150" rx="20" fill="#0F172A" stroke="#FBBF24" stroke-width="4"/>' +
          '<rect x="176" y="96" width="38" height="24" rx="6" fill="#FBBF24"/>' +
          '<rect x="272" y="102" width="96" height="174" rx="22" fill="#0F172A" stroke="#38BDF8" stroke-width="4"/>' +
          '<rect x="298" y="72" width="44" height="26" rx="6" fill="#38BDF8"/>' +
          '<rect x="400" y="135" width="90" height="140" rx="20" fill="#0F172A" stroke="#10B981" stroke-width="4"/>' +
          '<ellipse cx="445" cy="135" rx="42" ry="14" fill="#34D399"/>' +
          '<rect x="34" y="334" width="572" height="52" rx="14" fill="rgba(15,23,42,0.9)" stroke="#334155"/>' +
          '<text x="320" y="365" text-anchor="middle" fill="#F8FAFC" font-size="14" font-weight="800" font-family="Inter,sans-serif">Árabes 1 Linha • Originais • 30ml • Miniaturas 25ml • Livence • Bodysplash</text>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 640 420" width="640" height="420" fill="none" role="img" aria-label="Loja L2099 Brás e Ônibus de Excursão">' +
        '<defs><linearGradient id="sl2Bg" x1="0" y1="0" x2="640" y2="420" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#071318"/><stop offset="100%" stop-color="#0F292E"/></linearGradient></defs>' +
        '<rect width="640" height="420" rx="20" fill="url(#sl2Bg)"/>' +
        '<circle cx="320" cy="190" r="145" fill="#10B981" opacity="0.16"/>' +
        '<rect x="135" y="110" width="370" height="155" rx="26" fill="#0F172A" stroke="#34D399" stroke-width="4"/>' +
        '<rect x="165" y="138" width="135" height="62" rx="10" fill="#1E293B"/>' +
        '<rect x="315" y="138" width="160" height="62" rx="10" fill="#1E293B"/>' +
        '<circle cx="205" cy="268" r="24" fill="#090D16" stroke="#94A3B8" stroke-width="5"/>' +
        '<circle cx="435" cy="268" r="24" fill="#090D16" stroke="#94A3B8" stroke-width="5"/>' +
        '<text x="320" y="238" text-anchor="middle" fill="#6EE7B7" font-size="15" font-weight="800" font-family="Inter,sans-serif">ÔNIBUS DE EXCURSÃO FIXO R$ 50,00 • LOJA L2099 BRÁS</text>' +
        '<rect x="34" y="334" width="572" height="52" rx="14" fill="rgba(15,23,42,0.9)" stroke="#334155"/>' +
        '<text x="320" y="365" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800" font-family="Inter,sans-serif">Circuito de Compras — Rua São Caetano, 812 • 2º andar, Corredor D Azul</text>' +
      '</svg>'
    );
  }

  function renderHero() {
    var mount = document.getElementById('hero-content-mount');
    if (!mount) return;

    var banners = STATE.brandMedia.banners || DEFAULT_BRAND_MEDIA.banners;
    if (STATE.activeSlide >= banners.length) STATE.activeSlide = 0;
    if (STATE.activeSlide < 0) STATE.activeSlide = banners.length - 1;

    var slide = banners[STATE.activeSlide];
    var isMobile = window.innerWidth < 640;
    var chosenImg = (isMobile && slide.mobileImg) ? slide.mobileImg : (slide.desktopImg || slide.mobileImg || '');
    var hasCustomImage = !!chosenImg.trim();

    var progressBarsHtml = banners.map(function (b, i) {
      var isDone = i < STATE.activeSlide;
      var isCurrent = i === STATE.activeSlide;
      var fillWidth = isDone ? '100%' : (isCurrent ? STATE.heroProgress + '%' : '0%');
      return (
        '<div class="lf-progress-track ' + (isDone ? 'is-done' : '') + '" data-hero-action="goto-slide" data-slide="' + i + '" role="button" tabindex="0" aria-label="Banner ' + (i + 1) + '">' +
          '<div class="lf-progress-fill" style="width:' + fillWidth + '"></div>' +
        '</div>'
      );
    }).join('');

    var mainStageHtml = '';
    if (hasCustomImage) {
      mainStageHtml =
        '<div class="lf-hero-stage" id="hero-swipe-zone">' +
          '<div class="lf-banner-media">' +
            '<img src="' + escapeHtml(chosenImg) + '" alt="' + escapeHtml(slide.title || 'Banner Luis Fornecedor') + '">' +
            '<div class="lf-banner-overlay">' +
              '<div class="max-w-xl space-y-3">' +
                (slide.badge ? '<span class="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-bold">' + escapeHtml(slide.badge) + '</span>' : '') +
                '<h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">' + escapeHtml(slide.title) + '</h1>' +
                (slide.subtitle ? '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + escapeHtml(slide.subtitle) + '</p>' : '') +
                '<div class="flex flex-wrap gap-2 pt-1">' +
                  (slide.ctaText ? '<a href="' + escapeHtml(slide.ctaHref || '#dept-arabes') + '" class="lf-shimmer-btn min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center transition">' + escapeHtml(slide.ctaText) + '</a>' : '') +
                  (slide.secondaryText ? '<a href="' + escapeHtml(slide.secondaryHref || '#unidade-bras') + '" class="min-h-[42px] px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-600 text-white font-bold text-xs inline-flex items-center justify-center transition">' + escapeHtml(slide.secondaryText) + '</a>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      var visualArtwork = STATE.activeSlide === 0 ? renderCouplePortraitSvg() : renderSlideVisualSvg(STATE.activeSlide);
      mainStageHtml =
        '<div class="lf-hero-stage p-4 sm:p-6" id="hero-swipe-zone">' +
          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">' +
            '<div class="lg:col-span-7 space-y-3.5">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold">' +
                  escapeHtml(slide.badge || 'Campanha de Fim de Ano • Brás SP') +
                '</span>' +
              '</div>' +
              '<h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">' +
                escapeHtml(slide.title) +
              '</h1>' +
              '<p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">' +
                escapeHtml(slide.subtitle) +
              '</p>' +
              '<div class="flex flex-wrap gap-2 pt-1">' +
                '<a href="' + escapeHtml(slide.ctaHref || '#dept-arabes') + '" class="lf-shimmer-btn min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center transition">' +
                  escapeHtml(slide.ctaText || 'Ver Árabes, Cremes & Bodysplash') +
                '</a>' +
                '<a href="' + escapeHtml(slide.secondaryHref || '#dept-smartwatches') + '" class="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs inline-flex items-center justify-center transition">' +
                  escapeHtml(slide.secondaryText || 'Smartwatches & Eletrônicos') +
                '</a>' +
              '</div>' +
            '</div>' +

            '<div class="lg:col-span-5">' +
              '<div class="rounded-2xl overflow-hidden border border-slate-700/90 shadow-2xl bg-slate-950">' +
                visualArtwork +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    mount.innerHTML =
      mainStageHtml +
      '<!-- Carousel Controls & Progress Bars -->' +
      '<div class="flex items-center justify-between gap-3 mt-3">' +
        '<div class="flex items-center gap-2 flex-1 max-w-md">' + progressBarsHtml + '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" data-hero-action="prev-slide" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-extrabold" aria-label="Banner anterior">←</button>' +
          '<button type="button" data-hero-action="toggle-pause" class="h-8 px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-300">' + (STATE.heroPaused ? '▶' : '❚❚') + '</button>' +
          '<button type="button" data-hero-action="next-slide" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-extrabold" aria-label="Próximo banner">→</button>' +
          '<button type="button" id="hero-open-cms-btn" class="h-8 px-3 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-300 text-[11px] font-bold">Trocar Banners</button>' +
        '</div>' +
      '</div>' +

      '<!-- 4 Pillars Strip -->' +
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5">' +
        '<div class="lf-pillar-card">' +
          '<span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Grade Aberta</span>' +
          '<strong class="text-xs font-extrabold text-white">A partir de 1 un</strong>' +
          '<span class="text-[11px] text-slate-400">Avulso ou atalhos de 10, 25 e 50 un.</span>' +
        '</div>' +
        '<div class="lf-pillar-card">' +
          '<span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Endereço Brás</span>' +
          '<strong class="text-xs font-extrabold text-white">Loja L2099</strong>' +
          '<span class="text-[11px] text-slate-400">2º andar, Corredor D Azul • R. São Caetano, 812.</span>' +
        '</div>' +
        '<div class="lf-pillar-card">' +
          '<span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">Excursões</span>' +
          '<strong class="text-xs font-extrabold text-white">Ônibus fixo R$ 50</strong>' +
          '<span class="text-[11px] text-slate-400">Entrega programada em ônibus de excursão.</span>' +
        '</div>' +
        '<div class="lf-pillar-card">' +
          '<span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Expediente</span>' +
          '<strong class="text-xs font-extrabold text-white">Seg a Sex • 8h–16h</strong>' +
          '<span class="text-[11px] text-slate-400">contato@luisfornecedor.com.br</span>' +
        '</div>' +
      '</div>';

    bindHeroSwipe();
  }

  function updateHeroProgressOnly() {
    var fills = document.querySelectorAll('#hero-content-mount .lf-progress-track');
    fills.forEach(function (track, idx) {
      var fill = track.querySelector('.lf-progress-fill');
      if (!fill) return;
      if (idx < STATE.activeSlide) fill.style.width = '100%';
      else if (idx === STATE.activeSlide) fill.style.width = STATE.heroProgress + '%';
      else fill.style.width = '0%';
    });
  }

  function bindHeroSwipe() {
    var zone = document.getElementById('hero-swipe-zone');
    if (!zone || zone.dataset.swipeBound) return;
    zone.dataset.swipeBound = '1';
    var startX = 0;
    zone.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) startX = e.touches[0].clientX;
    }, { passive: true });
    zone.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 42) {
        STATE.activeSlide += diff < 0 ? 1 : -1;
        STATE.heroProgress = 0;
        renderHero();
      }
    }, { passive: true });
  }

  // ===== 3B. CLIENT SELF-SERVICE MEDIA MANAGER (LOGO & BANNERS) =====
  function renderCmsDrawer() {
    var panel = document.getElementById('cms-drawer-body');
    if (!panel) return;
    var bm = STATE.brandMedia;

    var bannersEditorHtml = bm.banners.map(function (b, idx) {
      return (
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="text-xs font-extrabold text-slate-900">Banner #' + (idx + 1) + '</span>' +
            '<div class="flex items-center gap-1">' +
              (idx > 0 ? '<button type="button" data-cms-action="move-banner" data-idx="' + idx + '" data-dir="-1" class="px-2 py-1 rounded bg-slate-100 text-[11px] font-bold">↑</button>' : '') +
              (idx < bm.banners.length - 1 ? '<button type="button" data-cms-action="move-banner" data-idx="' + idx + '" data-dir="1" class="px-2 py-1 rounded bg-slate-100 text-[11px] font-bold">↓</button>' : '') +
              (bm.banners.length > 1 ? '<button type="button" data-cms-action="remove-banner" data-idx="' + idx + '" class="px-2 py-1 rounded bg-rose-50 text-rose-700 text-[11px] font-bold">Excluir</button>' : '') +
            '</div>' +
          '</div>' +

          '<div class="space-y-1.5 text-xs">' +
            '<label class="block">' +
              '<span class="text-[11px] font-bold text-slate-600">Imagem Desktop (URL ou Upload):</span>' +
              '<div class="flex gap-1.5 mt-1">' +
                '<input type="text" value="' + escapeHtml(b.desktopImg || '') + '" placeholder="https://... ou envie arquivo ao lado" data-cms-field="desktopImg" data-idx="' + idx + '" class="flex-1 h-9 px-2.5 rounded-lg border border-slate-300 text-xs">' +
                '<label class="h-9 px-2.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold inline-flex items-center cursor-pointer shrink-0">' +
                  'Subir<input type="file" accept="image/*" class="hidden" data-cms-upload="desktopImg" data-idx="' + idx + '">' +
                '</label>' +
              '</div>' +
            '</label>' +

            '<label class="block">' +
              '<span class="text-[11px] font-bold text-slate-600">Imagem Mobile Opcional (URL ou Upload):</span>' +
              '<div class="flex gap-1.5 mt-1">' +
                '<input type="text" value="' + escapeHtml(b.mobileImg || '') + '" placeholder="Opcional (usa Desktop se vazio)" data-cms-field="mobileImg" data-idx="' + idx + '" class="flex-1 h-9 px-2.5 rounded-lg border border-slate-300 text-xs">' +
                '<label class="h-9 px-2.5 rounded-lg bg-slate-700 text-white text-[11px] font-bold inline-flex items-center cursor-pointer shrink-0">' +
                  'Subir<input type="file" accept="image/*" class="hidden" data-cms-upload="mobileImg" data-idx="' + idx + '">' +
                '</label>' +
              '</div>' +
            '</label>' +

            '<label class="block">' +
              '<span class="text-[11px] font-bold text-slate-600">Título sobre o Banner:</span>' +
              '<input type="text" value="' + escapeHtml(b.title || '') + '" data-cms-field="title" data-idx="' + idx + '" class="w-full h-9 px-2.5 mt-1 rounded-lg border border-slate-300 text-xs">' +
            '</label>' +

            '<label class="block">' +
              '<span class="text-[11px] font-bold text-slate-600">Subtítulo:</span>' +
              '<input type="text" value="' + escapeHtml(b.subtitle || '') + '" data-cms-field="subtitle" data-idx="' + idx + '" class="w-full h-9 px-2.5 mt-1 rounded-lg border border-slate-300 text-xs">' +
            '</label>' +

            '<div class="grid grid-cols-2 gap-1.5">' +
              '<label class="block">' +
                '<span class="text-[11px] font-bold text-slate-600">Texto do Botão:</span>' +
                '<input type="text" value="' + escapeHtml(b.ctaText || '') + '" data-cms-field="ctaText" data-idx="' + idx + '" class="w-full h-9 px-2.5 mt-1 rounded-lg border border-slate-300 text-xs">' +
              '</label>' +
              '<label class="block">' +
                '<span class="text-[11px] font-bold text-slate-600">Link do Botão:</span>' +
                '<input type="text" value="' + escapeHtml(b.ctaHref || '') + '" data-cms-field="ctaHref" data-idx="' + idx + '" class="w-full h-9 px-2.5 mt-1 rounded-lg border border-slate-300 text-xs">' +
              '</label>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    panel.innerHTML =
      '<div class="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-950 text-white shrink-0">' +
        '<div>' +
          '<div class="text-[10px] font-bold uppercase tracking-wider text-sky-300">Painel do Lojista • NextLevel Commerce</div>' +
          '<h2 class="text-base font-extrabold">Logo &amp; Banners da Hero</h2>' +
        '</div>' +
        '<button type="button" id="close-cms-btn" class="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold" aria-label="Fechar painel">✕</button>' +
      '</div>' +

      '<div class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5">' +
          '<div class="text-xs font-extrabold text-slate-900">1. Logo da Loja no Topo</div>' +
          '<p class="text-[11px] text-slate-500">Cole a URL da logo cadastrada no sistema ou faça upload direto abaixo (SVG/PNG transparente recomendado).</p>' +
          '<div class="flex gap-1.5">' +
            '<input type="text" id="cms-logo-url" value="' + escapeHtml(bm.logoUrl || '') + '" placeholder="https://seu-cdn.com/logo-luis.png" class="flex-1 h-9 px-2.5 rounded-lg border border-slate-300 text-xs">' +
            '<label class="h-9 px-3 rounded-lg bg-slate-900 text-white text-[11px] font-bold inline-flex items-center cursor-pointer shrink-0">' +
              'Subir Logo<input type="file" accept="image/*" class="hidden" id="cms-logo-upload">' +
            '</label>' +
          '</div>' +
          '<div class="flex items-center justify-between gap-2 text-xs pt-1">' +
            '<span class="font-bold text-slate-700">Altura da Logo: <strong id="cms-logo-h-val">' + (bm.logoHeight || 40) + 'px</strong></span>' +
            '<input type="range" id="cms-logo-height" min="28" max="60" value="' + (bm.logoHeight || 40) + '" class="w-36 accent-blue-600">' +
          '</div>' +
        '</div>' +

        '<div class="space-y-2.5">' +
          '<div class="flex items-center justify-between">' +
            '<span class="text-xs font-extrabold text-slate-900">2. Banners Rotativos da Hero (' + bm.banners.length + ')</span>' +
            '<button type="button" data-cms-action="add-banner" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold">+ Novo Banner</button>' +
          '</div>' +
          bannersEditorHtml +
        '</div>' +
      '</div>' +

      '<div class="p-4 border-t border-slate-200 bg-white flex items-center justify-between gap-2 shrink-0">' +
        '<button type="button" data-cms-action="reset-media" class="min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100">Restaurar Padrão</button>' +
        '<button type="button" id="save-close-cms-btn" class="flex-1 min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold">Aplicar na Loja</button>' +
      '</div>';
  }

  // ===== 4. PRODUCT CARD SVG ILLUSTRATIONS & MEDIA RENDERER =====
  function renderProductSvg(prod) {
    var color = prod.accent || '#059669';
    var glyph = '';

    if (prod.icon === 'perfume') {
      glyph = '<rect x="86" y="42" width="28" height="18" rx="4" fill="#FBBF24"/>' +
              '<rect x="66" y="62" width="68" height="94" rx="18" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<rect x="76" y="84" width="48" height="42" rx="8" fill="#1E293B" stroke="#FDE68A" stroke-width="1.5"/>';
    } else if (prod.icon === 'cream') {
      glyph = '<ellipse cx="100" cy="68" rx="34" ry="12" fill="#34D399"/>' +
              '<rect x="66" y="68" width="68" height="84" rx="16" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<rect x="76" y="92" width="48" height="32" rx="7" fill="#ECFDF5"/>';
    } else if (prod.icon === 'splash') {
      glyph = '<rect x="92" y="34" width="16" height="22" rx="4" fill="#38BDF8"/>' +
              '<rect x="68" y="56" width="64" height="104" rx="18" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<circle cx="100" cy="108" r="18" fill="#1E293B" stroke="#93C5FD" stroke-width="2.5"/>';
    } else if (prod.icon === 'watch') {
      glyph = '<rect x="78" y="36" width="44" height="128" rx="14" fill="#1E293B"/>' +
              '<rect x="64" y="60" width="72" height="80" rx="18" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<rect x="74" y="70" width="52" height="60" rx="11" fill="#1E293B"/>' +
              '<path d="M88 100h24M100 86v14" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>';
    } else if (prod.icon === 'audio' || prod.icon === 'charger') {
      glyph = '<rect x="58" y="60" width="84" height="80" rx="22" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<path d="M103 78 91 101h11l-4 21 14-23h-11l2-21Z" fill="#38BDF8"/>';
    } else {
      glyph = '<rect x="62" y="56" width="76" height="88" rx="18" fill="#0F172A" stroke="' + color + '" stroke-width="4"/>' +
              '<circle cx="100" cy="100" r="20" fill="#1E293B" stroke="#FBBF24" stroke-width="3.5"/>';
    }

    return (
      '<svg viewBox="0 0 200 200" width="200" height="200" fill="none" aria-hidden="true">' +
        '<rect width="200" height="200" fill="#F1F5F9"/>' +
        '<circle cx="100" cy="100" r="70" fill="#E2E8F0" opacity="0.65"/>' +
        glyph +
      '</svg>'
    );
  }

  function renderProductMedia(prod) {
    if (prod.imageUrl) {
      return '<img src="' + escapeHtml(prod.imageUrl) + '" alt="' + escapeHtml(prod.name) + '" loading="lazy" decoding="async" class="w-full h-full object-cover">';
    }
    return renderProductSvg(prod);
  }

  // ===== 5. RENDER PRODUCT CARD (10/25/50 SHORTCUTS = FAST QUANTITY ONLY, NO DISCOUNT) =====
  function renderProductCard(prod, isClone) {
    var selectedQtyShortcut = STATE.selectedQtyShortcutByProd[prod.id] || null;
    var activeQty = selectedQtyShortcut || 1;
    var unitPrice = getStandardUnitPrice(prod);
    var totalLineCost = Number((unitPrice * activeQty).toFixed(2));
    var profitPerUnit = Number(Math.max(0, prod.resale - unitPrice).toFixed(2));
    var marginPct = unitPrice > 0 ? Math.round((profitPerUnit / unitPrice) * 100) : 0;
    var badgeClass = 'lf-badge--' + (prod.badgeStyle || 'giro');

    var qtyPillsHtml = QUICK_QTY_SHORTCUTS.map(function (qVal) {
      var isSel = selectedQtyShortcut === qVal;
      return (
        '<button type="button" class="lf-lot-pill ' + (isSel ? 'is-selected' : '') + '" ' +
          'data-action="toggle-qty-shortcut" data-prod="' + escapeHtml(prod.id) + '" data-qty="' + qVal + '" ' +
          'title="Agilizar ' + qVal + ' unidades no pedido">' +
          qVal + ' un' +
        '</button>'
      );
    }).join('');

    var buttonLabel = selectedQtyShortcut
      ? 'Adicionar (' + selectedQtyShortcut + ' un)'
      : 'Adicionar (1 un)';

    return (
      '<article class="lf-prod-card" data-prod-id="' + escapeHtml(prod.id) + '">' +
        '<div>' +
          '<div class="lf-card-media" data-action="open-pdp" data-prod="' + escapeHtml(prod.id) + '">' +
            '<span class="lf-badge-topleft ' + badgeClass + '">' + escapeHtml(prod.badge) + '</span>' +
            renderProductMedia(prod) +
          '</div>' +
        '</div>' +

        '<div class="lf-card-body">' +
          '<div class="lf-card-sku-row">' +
            '<span>SKU ' + escapeHtml(prod.sku) + '</span>' +
            '<span>' + escapeHtml(prod.sub) + '</span>' +
          '</div>' +

          '<h3 class="lf-card-title" data-action="open-pdp" data-prod="' + escapeHtml(prod.id) + '">' + escapeHtml(prod.name) + '</h3>' +

          '<div class="lf-price-panel">' +
            '<div class="lf-price-main-row">' +
              '<span class="lf-price-value">' + formatBRL(unitPrice) + '</span>' +
              '<span class="lf-price-label">por un.</span>' +
            '</div>' +
            '<div class="lf-resale-row">' +
              '<span>Revenda sug.:</span>' +
              '<span>' + formatBRL(prod.resale) + '</span>' +
            '</div>' +
            '<div class="lf-profit-pill">' +
              '<span>Lucro: +' + formatBRL(profitPerUnit) + '/un</span>' +
              '<span>+' + marginPct + '%</span>' +
            '</div>' +
          '</div>' +

          '<div class="lf-lot-section">' +
            '<div class="lf-lot-hint">' +
              '<span>' + (selectedQtyShortcut ? 'Qtd. rápida: ' + formatBRL(totalLineCost) : 'Qtd. rápida (sem desconto):') + '</span>' +
              (selectedQtyShortcut
                ? '<button type="button" class="text-[10px] font-bold text-blue-700 underline" data-action="clear-qty-shortcut" data-prod="' + escapeHtml(prod.id) + '">1 un</button>'
                : '<span class="text-slate-500 font-semibold">1 un padrão</span>') +
            '</div>' +
            '<div class="lf-lot-pills" role="group" aria-label="Atalhos rápidos de quantidade">' +
              qtyPillsHtml +
            '</div>' +
          '</div>' +

          '<div class="lf-card-actions">' +
            '<button type="button" class="lf-add-btn" data-action="add-to-cart" data-prod="' + escapeHtml(prod.id) + '">' +
              buttonLabel +
            '</button>' +
            (!isClone
              ? '<button type="button" class="lf-mix-btn" data-action="open-pdp" data-prod="' + escapeHtml(prod.id) + '" title="Ver detalhes e montar mix" aria-label="Ver detalhes de ' + escapeHtml(prod.name) + '">Mix</button>'
              : '') +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // ===== 6. RENDER ALL 6 DEPARTMENTS =====
  function renderCatalog() {
    var container = document.getElementById('departments-container');
    if (!container) return;

    var q = (STATE.searchQuery || '').trim().toLowerCase();
    var statusBar = document.getElementById('search-status-bar');
    var statusText = document.getElementById('search-status-text');
    var totalMatched = 0;

    var sectionsHtml = DEPARTMENTS.map(function (dept, idx) {
      var activeSub = STATE.subfilterByDept[dept.key] || 'Todos';
      var mode = STATE.viewModeByDept[dept.key] || 'grid';
      var isPaused = !!STATE.carouselPausedByDept[dept.key];

      var filtered = PRODUCTS.filter(function (p) {
        if (p.deptKey !== dept.key) return false;
        if (activeSub !== 'Todos' && p.sub !== activeSub) return false;
        if (q) {
          var hay = (p.name + ' ' + p.sku + ' ' + p.sub + ' ' + p.deptLabel).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      totalMatched += filtered.length;
      if (q && filtered.length === 0) return '';

      var subpillsHtml = dept.subcategories.map(function (subName) {
        var active = subName === activeSub;
        return (
          '<button type="button" class="min-h-[32px] px-3 rounded-full text-xs font-semibold border transition ' +
            (active
              ? 'bg-slate-900 border-slate-900 text-white'
              : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900') +
            '" data-action="set-subfilter" data-dept="' + dept.key + '" data-sub="' + escapeHtml(subName) + '">' +
            escapeHtml(subName) +
          '</button>'
        );
      }).join('');

      var productsHtml = '';
      if (mode === 'carousel' && !q) {
        var dur = 46 + idx * 4;
        productsHtml =
          '<div class="lf-marquee-viewport ' + (isPaused ? 'is-paused' : '') + '">' +
            '<div class="lf-marquee-track" style="--marquee-dur:' + dur + 's">' +
              filtered.map(function (p) { return renderProductCard(p, false); }).join('') +
              filtered.map(function (p) { return renderProductCard(p, true); }).join('') +
            '</div>' +
          '</div>';
      } else {
        productsHtml =
          '<div class="lf-prod-grid">' +
            filtered.map(function (p) { return renderProductCard(p, false); }).join('') +
          '</div>';
      }

      return (
        '<section class="lf-dept-section" id="' + dept.id + '">' +
          '<div class="lf-container">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-3">' +
              '<div>' +
                '<div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Departamento • ' + filtered.length + ' itens</div>' +
                '<h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">' + escapeHtml(dept.label) + '</h2>' +
                '<p class="text-xs text-slate-600 mt-0.5">' + escapeHtml(dept.subtitle) + '</p>' +
              '</div>' +

              (!q
                ? '<div class="flex items-center gap-1.5 self-start sm:self-end">' +
                    '<div class="inline-flex p-0.5 rounded-xl bg-slate-200/80 border border-slate-300">' +
                      '<button type="button" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ' +
                        (mode === 'grid' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-700') +
                        '" data-action="set-mode" data-dept="' + dept.key + '" data-mode="grid">Grade Fixa</button>' +
                      '<button type="button" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ' +
                        (mode === 'carousel' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-700') +
                        '" data-action="set-mode" data-dept="' + dept.key + '" data-mode="carousel">Carrossel</button>' +
                    '</div>' +
                    (mode === 'carousel'
                      ? '<button type="button" class="min-h-[36px] px-3 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800" data-action="toggle-pause" data-dept="' + dept.key + '">' +
                          (isPaused ? 'Retomar' : 'Pausar') +
                        '</button>'
                      : '') +
                  '</div>'
                : '') +
            '</div>' +

            '<div class="flex items-center justify-between gap-2 flex-wrap mb-4">' +
              '<div class="flex items-center gap-1.5 flex-wrap">' + subpillsHtml + '</div>' +
              '<span class="text-[11px] font-semibold text-slate-500">10, 25 ou 50 un agilizam a quantidade (sem desconto adicional)</span>' +
            '</div>' +

            productsHtml +
          '</div>' +
        '</section>'
      );
    }).join('');

    if (q && totalMatched === 0) {
      container.innerHTML =
        '<div class="lf-container py-12 text-center">' +
          '<div class="max-w-md mx-auto p-6 rounded-2xl bg-white border border-slate-200">' +
            '<h2 class="text-base font-extrabold text-slate-900 mb-1">Nenhum produto encontrado para "' + escapeHtml(STATE.searchQuery) + '"</h2>' +
            '<p class="text-xs text-slate-600 mb-4">Busque por árabe, creme, livence, bodysplash, smartwatch ou SKU.</p>' +
            '<button type="button" id="empty-clear-search-btn" class="min-h-[40px] px-4 rounded-xl bg-slate-900 text-white text-xs font-bold">Mostrar catálogo completo</button>' +
          '</div>' +
        '</div>';
    } else {
      container.innerHTML = sectionsHtml;
    }

    if (statusBar && statusText) {
      if (q) {
        statusBar.classList.remove('hidden');
        statusText.textContent = totalMatched + ' produto(s) encontrado(s) para "' + STATE.searchQuery + '"';
      } else {
        statusBar.classList.add('hidden');
      }
    }

    var mobileLayoutLabel = document.getElementById('mobile-layout-label');
    if (mobileLayoutLabel) {
      mobileLayoutLabel.textContent = STATE.viewModeByDept['arabes'] === 'grid' ? 'Carrossel' : 'Grade Fixa';
    }
  }

  // ===== 7. PDP MODAL WITH EXPANDED PROFIT CROSS-SELL MODULE =====
  var pdpState = {
    prodId: null,
    qty: 1,
    checkedAddons: {}
  };

  function openPdp(prodId) {
    var prod = getProductById(prodId);
    if (!prod) return;
    pdpState.prodId = prod.id;
    pdpState.qty = STATE.selectedQtyShortcutByProd[prod.id] || 1;
    pdpState.checkedAddons = {};
    renderPdpModal();
    var modal = document.getElementById('pdp-modal');
    if (modal) {
      modal.hidden = false;
      modal.removeAttribute('hidden');
      modal.classList.add('is-open');
      modal.style.setProperty('display', 'flex', 'important');
      modal.style.setProperty('opacity', '1', 'important');
      modal.style.setProperty('visibility', 'visible', 'important');
      modal.style.setProperty('pointer-events', 'auto', 'important');
      modal.style.setProperty('z-index', '9999', 'important');
    }
  }

  function closePdp() {
    var modal = document.getElementById('pdp-modal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.hidden = true;
      modal.style.setProperty('display', 'none', 'important');
      modal.style.setProperty('opacity', '0', 'important');
      modal.style.setProperty('visibility', 'hidden', 'important');
    }
  }

  function openCartDrawer() {
    renderCartDrawer();
    var drawer = document.getElementById('cart-drawer');
    if (drawer) {
      drawer.hidden = false;
      drawer.removeAttribute('hidden');
      drawer.classList.add('is-open');
      drawer.style.setProperty('display', 'flex', 'important');
      drawer.style.setProperty('opacity', '1', 'important');
      drawer.style.setProperty('visibility', 'visible', 'important');
      drawer.style.setProperty('pointer-events', 'auto', 'important');
      drawer.style.setProperty('z-index', '9999', 'important');
    }
  }

  function closeCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.hidden = true;
      drawer.style.setProperty('display', 'none', 'important');
      drawer.style.setProperty('opacity', '0', 'important');
      drawer.style.setProperty('visibility', 'hidden', 'important');
    }
  }

  function computePdpBundleSummary() {
    var mainProd = getProductById(pdpState.prodId);
    var mainQty = Math.max(1, pdpState.qty);
    var mainUnitCost = getStandardUnitPrice(mainProd);

    var mainCostTotal = mainUnitCost * mainQty;
    var mainResaleTotal = mainProd.resale * mainQty;

    var extraCostTotal = 0;
    var extraResaleTotal = 0;
    var extraUnits = 0;

    Object.keys(pdpState.checkedAddons).forEach(function (addonId) {
      var q = pdpState.checkedAddons[addonId] || 0;
      if (q > 0) {
        var ap = getProductById(addonId);
        var uCost = getStandardUnitPrice(ap);
        extraCostTotal += uCost * q;
        extraResaleTotal += ap.resale * q;
        extraUnits += q;
      }
    });

    var combinedCost = mainCostTotal + extraCostTotal;
    var combinedResale = mainResaleTotal + extraResaleTotal;
    var totalNetProfit = Math.max(0, combinedResale - combinedCost);

    return {
      mainQty: mainQty,
      mainUnitCost: mainUnitCost,
      mainCostTotal: mainCostTotal,
      extraUnits: extraUnits,
      extraCostTotal: extraCostTotal,
      combinedUnits: mainQty + extraUnits,
      combinedCost: combinedCost,
      combinedResale: combinedResale,
      totalNetProfit: totalNetProfit
    };
  }

  function getAddonProductsFor(prod) {
    var addonIds = CROSS_SELL_MAP[prod.deptKey] || ['bodysplash-1', 'cremes-1', 'arabes-4', 'smartwatches-1'];
    if (!catalogSource.usingFallback && PRODUCTS.length > 1) {
      var others = PRODUCTS.filter(function (p) { return p.id !== prod.id; }).slice(0, 4);
      if (others.length > 0) return others;
    }
    return addonIds
      .filter(function (id) { return id !== prod.id; })
      .slice(0, 4)
      .map(getProductById);
  }

  function renderPdpModal() {
    if (!pdpState.prodId) return;
    var prod = getProductById(pdpState.prodId);
    var summary = computePdpBundleSummary();
    var unitProfit = Number(Math.max(0, prod.resale - summary.mainUnitCost).toFixed(2));
    var unitMarginPct = summary.mainUnitCost > 0 ? Math.round((unitProfit / summary.mainUnitCost) * 100) : 0;

    var addonProducts = getAddonProductsFor(prod);

    var body = document.getElementById('pdp-modal-body');
    if (!body) return;

    body.innerHTML =
      '<div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 bg-white shrink-0">' +
        '<div class="flex items-center gap-2 min-w-0">' +
          '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-800 truncate">' + escapeHtml(prod.deptLabel) + '</span>' +
          '<span class="text-xs font-semibold text-slate-500 hidden sm:inline">SKU ' + escapeHtml(prod.sku) + '</span>' +
        '</div>' +
        '<button type="button" id="close-pdp-btn" class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-slate-800 shrink-0" aria-label="Fechar janela">✕</button>' +
      '</div>' +

      '<div class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">' +
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
          '<div class="lg:col-span-5 space-y-3">' +
            '<div class="relative aspect-square max-h-[250px] sm:max-h-none mx-auto w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">' +
              '<span class="lf-badge-topleft lf-badge--' + (prod.badgeStyle || 'giro') + '">' + escapeHtml(prod.badge) + '</span>' +
              renderProductMedia(prod) +
            '</div>' +

            '<div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">' +
              '<div>' +
                '<h2 id="pdp-title" class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">' + escapeHtml(prod.name) + '</h2>' +
                '<p class="text-xs text-slate-600 mt-1 leading-relaxed">' + escapeHtml(prod.desc) + '</p>' +
              '</div>' +

              '<div class="grid grid-cols-3 gap-2 text-center">' +
                '<div class="p-2 rounded-xl bg-white border border-slate-200">' +
                  '<div class="text-[10px] font-semibold text-slate-500">Valor Unitário</div>' +
                  '<div class="text-sm font-extrabold text-slate-900">' + formatBRL(summary.mainUnitCost) + '</div>' +
                '</div>' +
                '<div class="p-2 rounded-xl bg-white border border-slate-200">' +
                  '<div class="text-[10px] font-semibold text-slate-500">Revenda Sug.</div>' +
                  '<div class="text-sm font-extrabold text-slate-800">' + formatBRL(prod.resale) + '</div>' +
                '</div>' +
                '<div class="p-2 rounded-xl bg-emerald-50 border border-emerald-200">' +
                  '<div class="text-[10px] font-semibold text-emerald-800">Lucro/un</div>' +
                  '<div class="text-sm font-extrabold text-emerald-700">+' + formatBRL(unitProfit) + ' (' + unitMarginPct + '%)</div>' +
                '</div>' +
              '</div>' +

              '<div class="space-y-2 pt-1">' +
                '<div class="flex items-center justify-between text-xs">' +
                  '<span class="font-bold text-slate-800">Quantidade:</span>' +
                  '<div class="inline-flex items-center rounded-xl border border-slate-300 bg-white">' +
                    '<button type="button" class="w-9 h-9 font-extrabold text-slate-800" data-pdp-action="step-qty" data-delta="-1">−</button>' +
                    '<span class="px-3 text-xs font-extrabold text-slate-900">' + summary.mainQty + ' un</span>' +
                    '<button type="button" class="w-9 h-9 font-extrabold text-slate-800" data-pdp-action="step-qty" data-delta="1">+</button>' +
                  '</div>' +
                '</div>' +

                '<div class="grid grid-cols-4 gap-1.5">' +
                  '<button type="button" class="min-h-[34px] rounded-lg border text-[11px] font-bold ' +
                    (summary.mainQty === 1 ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-300 text-slate-700') +
                    '" data-pdp-action="set-qty" data-qty="1">1 un</button>' +
                  QUICK_QTY_SHORTCUTS.map(function (qOpt) {
                    var active = summary.mainQty === qOpt;
                    return (
                      '<button type="button" class="min-h-[34px] rounded-lg border text-[11px] font-bold ' +
                        (active ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-300 text-slate-700') +
                        '" data-pdp-action="set-qty" data-qty="' + qOpt + '">' +
                        qOpt + ' un' +
                      '</button>'
                    );
                  }).join('') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">' +
            '<div>' +
              '<div class="flex flex-wrap items-start justify-between gap-2 pb-3 mb-3 border-b border-slate-200">' +
                '<div>' +
                  '<span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">Sugestões para Aumentar os Lucros</span>' +
                  '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">Monte o Mix de Fim de Ano</h3>' +
                  '<p class="text-xs text-slate-600">Combine itens complementares para elevar o lucro da sua revenda.</p>' +
                '</div>' +
                '<button type="button" data-pdp-action="select-all-mix" class="min-h-[34px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold shrink-0">' +
                  'Marcar Mix Sugerido' +
                '</button>' +
              '</div>' +

              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                addonProducts.map(function (ap) {
                  var checkedQty = pdpState.checkedAddons[ap.id] || 0;
                  var isChecked = checkedQty > 0;
                  var apUnitProfit = Number(Math.max(0, ap.resale - ap.baseCost).toFixed(2));
                  var apMargin = ap.baseCost > 0 ? Math.round((apUnitProfit / ap.baseCost) * 100) : 0;

                  return (
                    '<div class="p-3 rounded-xl border transition ' +
                      (isChecked ? 'bg-emerald-50/70 border-emerald-500' : 'bg-white border-slate-200') +
                      '">' +
                      '<div class="flex items-start gap-2.5">' +
                        '<input type="checkbox" class="mt-1 w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0" ' +
                          (isChecked ? 'checked ' : '') +
                          'data-pdp-action="toggle-addon" data-addon="' + escapeHtml(ap.id) + '" aria-label="Incluir ' + escapeHtml(ap.name) + ' no mix">' +
                        '<div class="w-11 h-11 rounded-lg overflow-hidden border border-slate-200 shrink-0">' +
                          renderProductMedia(ap) +
                        '</div>' +
                        '<div class="min-w-0 flex-1">' +
                          '<div class="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">' + escapeHtml(ap.name) + '</div>' +
                          '<div class="text-[11px] text-slate-600 mt-0.5">Unitário: <strong>' + formatBRL(ap.baseCost) + '</strong> • Revenda: ' + formatBRL(ap.resale) + '</div>' +
                          '<div class="text-[11px] font-bold text-emerald-700 mt-0.5">Lucro: +' + formatBRL(apUnitProfit) + '/un (+' + apMargin + '%)</div>' +
                        '</div>' +
                      '</div>' +

                      '<div class="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">' +
                        '<span class="text-[10px] font-semibold text-slate-500">Qtd. no mix:</span>' +
                        '<div class="flex items-center gap-1">' +
                          [1, 5, 10].map(function (qOpt) {
                            var activeQ = checkedQty === qOpt;
                            return (
                              '<button type="button" class="min-h-[26px] px-2 rounded-md text-[10px] font-bold border ' +
                                (activeQ ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700') +
                                '" data-pdp-action="set-addon-qty" data-addon="' + escapeHtml(ap.id) + '" data-qty="' + qOpt + '">' +
                                qOpt + ' un' +
                              '</button>'
                            );
                          }).join('') +
                        '</div>' +
                      '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="mt-4 p-3.5 rounded-xl bg-slate-900 text-white space-y-3">' +
              '<div class="grid grid-cols-3 gap-2 text-center sm:text-left">' +
                '<div>' +
                  '<div class="text-[10px] text-slate-400">Itens Extras</div>' +
                  '<div class="text-sm font-extrabold text-white">' + formatBRL(summary.extraCostTotal) + '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="text-[10px] text-slate-400">Revenda Estimada</div>' +
                  '<div class="text-sm font-extrabold text-sky-300">' + formatBRL(summary.combinedResale) + '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="text-[10px] text-emerald-300">+ Lucro Estimado</div>' +
                  '<div class="text-sm font-extrabold text-emerald-400">+' + formatBRL(summary.totalNetProfit) + '</div>' +
                '</div>' +
              '</div>' +

              '<button type="button" data-pdp-action="commit-mix" class="w-full min-h-[44px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition">' +
                (summary.extraUnits > 0
                  ? 'Adicionar Mix ao Pedido (' + summary.combinedUnits + ' un • ' + formatBRL(summary.combinedCost) + ')'
                  : 'Adicionar ao Pedido (' + summary.mainQty + ' un • ' + formatBRL(summary.mainCostTotal) + ')') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ===== 8. CART LOGIC & SLIDE-OVER ORDER DRAWER =====
  function resolveCartItemProduct(item) {
    if (item && item.snapshot) {
      return item.snapshot;
    }
    return getProductById(item.prodId);
  }

  function addProductToCart(prodId, qtyToAdd, snapshot) {
    var prod = snapshot || getProductById(prodId);
    var qty = Math.max(1, parseInt(qtyToAdd, 10) || 1);

    var existing = null;
    for (var i = 0; i < STATE.cart.length; i++) {
      if (STATE.cart[i].prodId === prod.id) {
        existing = STATE.cart[i];
        break;
      }
    }
    if (existing) {
      existing.qty += qty;
    } else {
      STATE.cart.push({
        prodId: prod.id,
        qty: qty,
        snapshot: {
          id: prod.id,
          sku: prod.sku,
          name: prod.name,
          baseCost: prod.baseCost,
          resale: prod.resale,
          icon: prod.icon,
          accent: prod.accent,
          imageUrl: prod.imageUrl || ''
        }
      });
    }
    saveCart(STATE.cart);
    updateCartBadges();
    renderCartDrawer();
    renderCartPage();
  }

  function getCartSummary() {
    var totalUnits = 0;
    var productsSubtotal = 0;
    var estimatedResaleTotal = 0;

    STATE.cart.forEach(function (item) {
      var p = resolveCartItemProduct(item);
      var unitCost = getStandardUnitPrice(p);
      totalUnits += item.qty;
      productsSubtotal += unitCost * item.qty;
      estimatedResaleTotal += p.resale * item.qty;
    });

    var excursionFee = STATE.cart.length > 0 && STATE.deliveryMethod === 'excursao' ? EXCURSION_FIXED_FEE : 0;
    var grandTotal = productsSubtotal + excursionFee;
    var estimatedProfit = Math.max(0, estimatedResaleTotal - productsSubtotal);
    var missingMinOrder = Math.max(0, MIN_WHOLESALE_ORDER - productsSubtotal);
    var minOrderPct = Math.min(100, Math.round((productsSubtotal / MIN_WHOLESALE_ORDER) * 100));

    return {
      totalUnits: totalUnits,
      productsSubtotal: Number(productsSubtotal.toFixed(2)),
      excursionFee: Number(excursionFee.toFixed(2)),
      grandTotal: Number(grandTotal.toFixed(2)),
      estimatedResaleTotal: Number(estimatedResaleTotal.toFixed(2)),
      estimatedProfit: Number(estimatedProfit.toFixed(2)),
      missingMinOrder: Number(missingMinOrder.toFixed(2)),
      minOrderPct: minOrderPct
    };
  }

  function updateCartBadges() {
    var summary = getCartSummary();
    var hBadge = document.getElementById('header-cart-badge');
    var mBadge = document.getElementById('mobile-cart-badge');
    if (hBadge) hBadge.textContent = String(summary.totalUnits);
    if (mBadge) mBadge.textContent = String(summary.totalUnits);

    var bulkBar = document.getElementById('sticky-bulk-bar');
    var bUnits = document.getElementById('bulk-bar-units');
    var bSub = document.getElementById('bulk-bar-subtotal');
    var bProf = document.getElementById('bulk-bar-profit');
    if (bulkBar) {
      if (summary.totalUnits > 0) {
        bulkBar.classList.remove('hidden');
        if (bUnits) bUnits.textContent = String(summary.totalUnits);
        if (bSub) bSub.textContent = formatBRL(summary.productsSubtotal);
        if (bProf) bProf.textContent = '+' + formatBRL(summary.estimatedProfit);
      } else {
        bulkBar.classList.add('hidden');
      }
    }
  }

  function buildWhatsAppOrderUrl() {
    var summary = getCartSummary();
    var deliveryLabels = {
      excursao: 'Ônibus de Excursão (taxa fixa R$ 50,00)',
      retirada: 'Retirada na Loja L2099 (2º andar, Corredor D Azul — R. São Caetano, 812, Brás)',
      transportadora: 'Transportadora / Correios'
    };

    var lines = [
      'Olá *Luis Fornecedor*! Segue meu pedido — *Boas festas com Luis fornecedor* (Loja L2099):',
      ''
    ];

    STATE.cart.forEach(function (item) {
      var p = resolveCartItemProduct(item);
      var unitCost = getStandardUnitPrice(p);
      lines.push('• ' + item.qty + 'x ' + p.name + ' (SKU ' + p.sku + ') — ' + formatBRL(unitCost) + '/un = ' + formatBRL(unitCost * item.qty));
    });

    lines.push('');
    lines.push('*Subtotal Produtos (' + summary.totalUnits + ' un):* ' + formatBRL(summary.productsSubtotal));
    if (summary.excursionFee > 0) {
      lines.push('*Ônibus de Excursão:* ' + formatBRL(summary.excursionFee));
    }
    lines.push('*Total:* ' + formatBRL(summary.grandTotal));
    lines.push('*Modalidade:* ' + (deliveryLabels[STATE.deliveryMethod] || deliveryLabels.excursao));
    lines.push('*Lucro Estimado na Revenda:* +' + formatBRL(summary.estimatedProfit));

    return 'https://wa.me/' + WHATSAPP_PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function renderCartItemsHtml() {
    if (STATE.cart.length === 0) {
      return (
        '<div class="p-6 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 my-4">' +
          '<div class="text-sm font-extrabold text-slate-900 mb-1">Seu pedido está vazio</div>' +
          '<p class="text-xs text-slate-600">Adicione 1 unidade por padrão ou use os atalhos de 10, 25 e 50 unidades no catálogo.</p>' +
        '</div>'
      );
    }

    return STATE.cart.map(function (item, idx) {
      var p = resolveCartItemProduct(item);
      var unitCost = getStandardUnitPrice(p);
      var lineTotal = unitCost * item.qty;
      var lineProfit = Math.max(0, (p.resale - unitCost) * item.qty);

      return (
        '<div class="flex gap-3 p-3 rounded-xl border border-slate-200 bg-white">' +
          '<div class="w-14 h-14 rounded-lg overflow-hidden border border-slate-200 shrink-0">' +
            renderProductMedia(p) +
          '</div>' +
          '<div class="flex-1 min-w-0">' +
            '<div class="text-xs font-bold text-slate-900 truncate">' + escapeHtml(p.name) + '</div>' +
            '<div class="text-[11px] text-slate-500">SKU ' + escapeHtml(p.sku) + ' • ' + formatBRL(unitCost) + '/un</div>' +
            '<div class="text-[11px] font-bold text-emerald-700 mt-0.5">Lucro estimado: +' + formatBRL(lineProfit) + '</div>' +
            '<div class="flex items-center justify-between gap-2 mt-2">' +
              '<div class="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50">' +
                '<button type="button" class="w-7 h-7 font-extrabold text-slate-800" data-cart-action="dec" data-idx="' + idx + '">−</button>' +
                '<span class="px-2 text-xs font-extrabold text-slate-900">' + item.qty + ' un</span>' +
                '<button type="button" class="w-7 h-7 font-extrabold text-slate-800" data-cart-action="inc" data-idx="' + idx + '">+</button>' +
              '</div>' +
              '<strong class="text-xs font-extrabold text-slate-900">' + formatBRL(lineTotal) + '</strong>' +
              '<button type="button" class="text-[11px] font-bold text-rose-600 hover:underline" data-cart-action="remove" data-idx="' + idx + '">Remover</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderDeliveryOptionsHtml() {
    var options = [
      { id: 'excursao', title: 'Ônibus de Excursão (R$ 50,00)', sub: 'Taxa fixa de R$ 50,00 para entrega no ônibus' },
      { id: 'retirada', title: 'Retirada na Loja L2099 (Brás)', sub: '2º andar, Corredor D Azul • R. São Caetano, 812' },
      { id: 'transportadora', title: 'Transportadora / Correios', sub: 'Envio combinado após conferência do pedido' }
    ];
    return options.map(function (opt) {
      var active = STATE.deliveryMethod === opt.id;
      return (
        '<button type="button" class="w-full p-2.5 rounded-xl border text-left transition ' +
          (active ? 'bg-slate-900 border-slate-900 text-white' : 'bg-slate-50 border-slate-200 text-slate-800') +
          '" data-cart-action="set-delivery" data-method="' + opt.id + '">' +
          '<div class="font-bold">' + opt.title + '</div>' +
          '<div class="text-[11px] ' + (active ? 'text-slate-300' : 'text-slate-500') + '">' + opt.sub + '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderCartDrawer() {
    var panel = document.getElementById('cart-drawer-body');
    if (!panel) return;
    var summary = getCartSummary();

    panel.innerHTML =
      '<div class="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-950 text-white shrink-0">' +
        '<div>' +
          '<div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Luis Fornecedor • Loja L2099</div>' +
          '<h2 class="text-base font-extrabold">Resumo do Pedido (' + summary.totalUnits + ' un)</h2>' +
        '</div>' +
        '<button type="button" id="close-cart-btn" class="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold" aria-label="Fechar pedido">✕</button>' +
      '</div>' +

      '<div class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 shrink-0">' +
        '<div class="flex items-center justify-between text-[11px] font-bold mb-1.5">' +
          '<span class="' + (summary.missingMinOrder > 0 ? 'text-slate-700' : 'text-emerald-700') + '">' +
            (summary.missingMinOrder > 0
              ? 'Faltam ' + formatBRL(summary.missingMinOrder) + ' para o mínimo de atacado (R$ 500,00)'
              : 'Pedido mínimo de atacado (R$ 500,00) atingido!') +
          '</span>' +
          '<span class="text-slate-600">' + summary.minOrderPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">' +
          '<div class="h-full bg-emerald-500 transition-all duration-200" style="width:' + summary.minOrderPct + '%"></div>' +
        '</div>' +
      '</div>' +

      '<div class="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">' +
        renderCartItemsHtml() +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">' +
          '<div class="text-xs font-extrabold text-slate-900">Retirada ou Entrega</div>' +
          '<div class="space-y-1.5 text-xs">' + renderDeliveryOptionsHtml() + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="p-4 border-t border-slate-200 bg-white space-y-2 shrink-0">' +
        '<div class="flex justify-between text-xs text-slate-600">' +
          '<span>Produtos (' + summary.totalUnits + ' un)</span>' +
          '<strong class="text-slate-900">' + formatBRL(summary.productsSubtotal) + '</strong>' +
        '</div>' +
        (summary.excursionFee > 0
          ? '<div class="flex justify-between text-xs text-slate-600">' +
              '<span>Ônibus de Excursão</span>' +
              '<strong class="text-slate-900">' + formatBRL(summary.excursionFee) + '</strong>' +
            '</div>'
          : '') +
        '<div class="flex justify-between text-sm font-extrabold text-slate-900 pt-1 border-t border-slate-100">' +
          '<span>Total do Pedido</span>' +
          '<span>' + formatBRL(summary.grandTotal) + '</span>' +
        '</div>' +
        '<div class="flex justify-between text-xs px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">' +
          '<span>Lucro Estimado na Revenda</span>' +
          '<strong>+' + formatBRL(summary.estimatedProfit) + '</strong>' +
        '</div>' +

        (STATE.cart.length > 0
          ? '<a href="' + buildWhatsAppOrderUrl() + '" target="_blank" rel="noopener" class="w-full min-h-[44px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center transition">' +
              'Enviar Pedido pelo WhatsApp' +
            '</a>'
          : '<button type="button" id="empty-close-cart-btn" class="w-full min-h-[42px] px-4 rounded-xl bg-slate-900 text-white font-bold text-xs">Escolher Produtos</button>') +
      '</div>';
  }

  function renderCartPage() {
    var mount = document.getElementById('lf-cart-page-mount');
    if (!mount) return;
    var summary = getCartSummary();

    mount.innerHTML =
      '<div class="mb-5 p-3.5 rounded-xl bg-slate-100 border border-slate-200">' +
        '<div class="flex items-center justify-between text-xs font-bold mb-1.5">' +
          '<span class="' + (summary.missingMinOrder > 0 ? 'text-slate-700' : 'text-emerald-700') + '">' +
            (summary.missingMinOrder > 0
              ? 'Faltam ' + formatBRL(summary.missingMinOrder) + ' para o mínimo de atacado (R$ 500,00)'
              : 'Pedido mínimo de atacado (R$ 500,00) atingido!') +
          '</span>' +
          '<span class="text-slate-600">' + summary.minOrderPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">' +
          '<div class="h-full bg-emerald-500 transition-all duration-200" style="width:' + summary.minOrderPct + '%"></div>' +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">' +
        '<div class="lg:col-span-7 space-y-3">' + renderCartItemsHtml() + '</div>' +
        '<div class="lg:col-span-5 space-y-4">' +
          '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
            '<div class="text-xs font-extrabold text-slate-900">Retirada ou Entrega</div>' +
            '<div class="space-y-1.5 text-xs">' + renderDeliveryOptionsHtml() + '</div>' +
          '</div>' +
          '<div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2">' +
            '<div class="flex justify-between text-xs text-slate-600"><span>Produtos (' + summary.totalUnits + ' un)</span><strong class="text-slate-900">' + formatBRL(summary.productsSubtotal) + '</strong></div>' +
            (summary.excursionFee > 0 ? '<div class="flex justify-between text-xs text-slate-600"><span>Ônibus de Excursão</span><strong class="text-slate-900">' + formatBRL(summary.excursionFee) + '</strong></div>' : '') +
            '<div class="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100"><span>Total do Pedido</span><span>' + formatBRL(summary.grandTotal) + '</span></div>' +
            '<div class="flex justify-between text-xs px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800"><span>Lucro Estimado na Revenda</span><strong>+' + formatBRL(summary.estimatedProfit) + '</strong></div>' +
            (STATE.cart.length > 0
              ? '<a href="' + buildWhatsAppOrderUrl() + '" target="_blank" rel="noopener" class="w-full min-h-[44px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center transition mt-2">Enviar Pedido pelo WhatsApp</a>'
              : '<a href="' + escapeHtml(STORE_DATA.storeUrl || '/') + '" class="w-full min-h-[42px] px-4 rounded-xl bg-slate-900 text-white font-bold text-xs inline-flex items-center justify-center mt-2">Escolher Produtos</a>') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ===== 9. EVENT LISTENERS =====
  var pageSelectedQty = 1;

  function handleGlobalInteraction(ev) {
    // Cart Item & Delivery Actions (inside drawer or cart page)
    var cartActEl = ev.target.closest('[data-cart-action]');
    if (cartActEl) {
      var cAct = cartActEl.getAttribute('data-cart-action');
      var cIdx = parseInt(cartActEl.getAttribute('data-idx') || '0', 10);
      if (cAct === 'inc' && STATE.cart[cIdx]) {
        STATE.cart[cIdx].qty += 1;
      } else if (cAct === 'dec' && STATE.cart[cIdx]) {
        if (STATE.cart[cIdx].qty > 1) STATE.cart[cIdx].qty -= 1;
        else STATE.cart.splice(cIdx, 1);
      } else if (cAct === 'remove' && STATE.cart[cIdx]) {
        STATE.cart.splice(cIdx, 1);
      } else if (cAct === 'set-delivery') {
        STATE.deliveryMethod = cartActEl.getAttribute('data-method') || 'excursao';
      }
      saveCart(STATE.cart);
      updateCartBadges();
      renderCartDrawer();
      renderCartPage();
      return;
    }

    // DB product card quick add on /catalog or /product
    var dbAddBtn = ev.target.closest('[data-db-add]');
    if (dbAddBtn) {
      var pId = dbAddBtn.getAttribute('data-db-add');
      var pName = dbAddBtn.getAttribute('data-product-name') || 'Produto';
      var pPriceCents = parseInt(dbAddBtn.getAttribute('data-product-price') || '0', 10) || 0;
      var pImage = dbAddBtn.getAttribute('data-product-image') || '';
      var unitCost = pPriceCents > 0 ? Number((pPriceCents / 100).toFixed(2)) : 19.90;
      addProductToCart(pId, 1, {
        id: pId,
        sku: String(pId).slice(0, 8).toUpperCase(),
        name: pName,
        baseCost: unitCost,
        resale: Number((unitCost * 2.3).toFixed(2)),
        icon: 'perfume',
        accent: '#1D4ED8',
        imageUrl: pImage
      });
      var prev = dbAddBtn.textContent;
      dbAddBtn.textContent = 'Adicionado (1 un)';
      dbAddBtn.classList.add('is-added');
      setTimeout(function () {
        dbAddBtn.textContent = prev;
        dbAddBtn.classList.remove('is-added');
      }, 850);
      return;
    }

    // Dedicated PDP page quantity pills & buttons
    var pageQtyBtn = ev.target.closest('[data-page-qty]');
    if (pageQtyBtn) {
      pageSelectedQty = Math.max(1, parseInt(pageQtyBtn.getAttribute('data-page-qty') || '1', 10));
      document.querySelectorAll('[data-page-qty]').forEach(function (el) {
        el.classList.toggle('is-selected', el === pageQtyBtn);
      });
      var addPageBtn = document.getElementById('page-add-to-cart-btn');
      if (addPageBtn && !addPageBtn.disabled) {
        addPageBtn.textContent = 'Adicionar ao Pedido (' + pageSelectedQty + ' un)';
      }
      return;
    }

    if (ev.target.closest('#page-add-to-cart-btn')) {
      var ctrl = document.querySelector('[data-pdp-page-controls]');
      if (ctrl) {
        var pid = ctrl.getAttribute('data-product-id');
        var pname = ctrl.getAttribute('data-product-name') || 'Produto';
        var pcents = parseInt(ctrl.getAttribute('data-product-price') || '0', 10) || 0;
        var pimg = ctrl.getAttribute('data-product-image') || '';
        var uCost = pcents > 0 ? Number((pcents / 100).toFixed(2)) : 19.90;
        addProductToCart(pid, pageSelectedQty, {
          id: pid,
          sku: String(pid).slice(0, 8).toUpperCase(),
          name: pname,
          baseCost: uCost,
          resale: Number((uCost * 2.3).toFixed(2)),
          icon: 'perfume',
          accent: '#1D4ED8',
          imageUrl: pimg
        });
        openCartDrawer();
      }
      return;
    }

    if (ev.target.closest('#page-open-drawer-btn')) {
      openCartDrawer();
      return;
    }

    // Gallery thumbnails on dedicated PDP page
    var thumbBtn = ev.target.closest('[data-gallery-thumb]');
    if (thumbBtn) {
      var mainImg = document.querySelector('[data-gallery-main]');
      var src = thumbBtn.getAttribute('data-src');
      if (mainImg && src) mainImg.src = src;
      return;
    }

    // Hero Carousel Controls
    var heroActEl = ev.target.closest('[data-hero-action]');
    if (heroActEl) {
      var hAct = heroActEl.getAttribute('data-hero-action');
      if (hAct === 'prev-slide') {
        STATE.activeSlide -= 1;
        STATE.heroProgress = 0;
        renderHero();
      } else if (hAct === 'next-slide') {
        STATE.activeSlide += 1;
        STATE.heroProgress = 0;
        renderHero();
      } else if (hAct === 'goto-slide') {
        STATE.activeSlide = parseInt(heroActEl.getAttribute('data-slide') || '0', 10);
        STATE.heroProgress = 0;
        renderHero();
      } else if (hAct === 'toggle-pause') {
        STATE.heroPaused = !STATE.heroPaused;
        renderHero();
      }
      return;
    }

    // Open / Close Client Media Manager (Logo & Banners)
    if (ev.target.closest('#open-cms-btn') || ev.target.closest('#hero-open-cms-btn')) {
      renderCmsDrawer();
      document.getElementById('cms-drawer').classList.add('is-open');
      return;
    }
    if (ev.target.id === 'close-cms-btn' || ev.target.id === 'save-close-cms-btn' || ev.target.id === 'cms-drawer') {
      saveBrandMedia(STATE.brandMedia);
      renderHeaderLogo();
      renderHero();
      document.getElementById('cms-drawer').classList.remove('is-open');
      return;
    }

    var cmsActEl = ev.target.closest('[data-cms-action]');
    if (cmsActEl) {
      var cActName = cmsActEl.getAttribute('data-cms-action');
      var bIdx = parseInt(cmsActEl.getAttribute('data-idx') || '0', 10);
      if (cActName === 'add-banner') {
        STATE.brandMedia.banners.push({
          id: 'banner-' + Date.now(),
          type: 'promo-slide',
          badge: 'Destaque Atacado • Loja L2099',
          title: 'Novo Banner Promocional Luis Fornecedor',
          subtitle: 'Configure a imagem desktop/mobile e o link de destino diretamente neste painel.',
          ctaText: 'Ver Catálogo',
          ctaHref: '#dept-arabes',
          secondaryText: '',
          secondaryHref: '',
          desktopImg: '',
          mobileImg: ''
        });
      } else if (cActName === 'remove-banner' && STATE.brandMedia.banners.length > 1) {
        STATE.brandMedia.banners.splice(bIdx, 1);
      } else if (cActName === 'move-banner') {
        var dir = parseInt(cmsActEl.getAttribute('data-dir') || '0', 10);
        var targetIdx = bIdx + dir;
        if (targetIdx >= 0 && targetIdx < STATE.brandMedia.banners.length) {
          var temp = STATE.brandMedia.banners[bIdx];
          STATE.brandMedia.banners[bIdx] = STATE.brandMedia.banners[targetIdx];
          STATE.brandMedia.banners[targetIdx] = temp;
        }
      } else if (cActName === 'reset-media') {
        STATE.brandMedia = JSON.parse(JSON.stringify(DEFAULT_BRAND_MEDIA));
        STATE.activeSlide = 0;
      }
      saveBrandMedia(STATE.brandMedia);
      renderHeaderLogo();
      renderHero();
      renderCmsDrawer();
      return;
    }

    var actionEl = ev.target.closest('[data-action]');
    if (actionEl) {
      var act = actionEl.getAttribute('data-action');
      var prodId = actionEl.getAttribute('data-prod');
      var deptKey = actionEl.getAttribute('data-dept');

      if (act === 'toggle-qty-shortcut' && prodId) {
        var clickedQty = parseInt(actionEl.getAttribute('data-qty') || '10', 10);
        if (STATE.selectedQtyShortcutByProd[prodId] === clickedQty) {
          delete STATE.selectedQtyShortcutByProd[prodId];
        } else {
          STATE.selectedQtyShortcutByProd[prodId] = clickedQty;
        }
        renderCatalog();
        return;
      }

      if (act === 'clear-qty-shortcut' && prodId) {
        delete STATE.selectedQtyShortcutByProd[prodId];
        renderCatalog();
        return;
      }

      if (act === 'add-to-cart' && prodId) {
        var qtyToAdd = STATE.selectedQtyShortcutByProd[prodId] || 1;
        addProductToCart(prodId, qtyToAdd);

        var prevLabel = actionEl.textContent;
        actionEl.textContent = 'Adicionado (' + qtyToAdd + ' un)';
        actionEl.classList.add('is-added');
        setTimeout(function () {
          actionEl.textContent = prevLabel;
          actionEl.classList.remove('is-added');
        }, 850);
        return;
      }

      if (act === 'open-pdp' && prodId) {
        ev.preventDefault();
        ev.stopPropagation();
        openPdp(prodId);
        return;
      }

      if (act === 'set-subfilter' && deptKey) {
        STATE.subfilterByDept[deptKey] = actionEl.getAttribute('data-sub') || 'Todos';
        renderCatalog();
        return;
      }

      if (act === 'set-mode' && deptKey) {
        STATE.viewModeByDept[deptKey] = actionEl.getAttribute('data-mode') || 'grid';
        renderCatalog();
        return;
      }

      if (act === 'toggle-pause' && deptKey) {
        STATE.carouselPausedByDept[deptKey] = !STATE.carouselPausedByDept[deptKey];
        renderCatalog();
        return;
      }
    }

    var pdpEl = ev.target.closest('[data-pdp-action]');
    if (pdpEl && pdpState.prodId) {
      var pAct = pdpEl.getAttribute('data-pdp-action');
      if (pAct === 'step-qty') {
        var delta = parseInt(pdpEl.getAttribute('data-delta') || '1', 10);
        pdpState.qty = Math.max(1, pdpState.qty + delta);
        renderPdpModal();
      } else if (pAct === 'set-qty') {
        pdpState.qty = Math.max(1, parseInt(pdpEl.getAttribute('data-qty') || '1', 10));
        renderPdpModal();
      } else if (pAct === 'toggle-addon') {
        var addonId = pdpEl.getAttribute('data-addon');
        if (pdpState.checkedAddons[addonId]) {
          delete pdpState.checkedAddons[addonId];
        } else {
          pdpState.checkedAddons[addonId] = 5;
        }
        renderPdpModal();
      } else if (pAct === 'set-addon-qty') {
        var aId = pdpEl.getAttribute('data-addon');
        var aQty = parseInt(pdpEl.getAttribute('data-qty') || '1', 10);
        pdpState.checkedAddons[aId] = aQty;
        renderPdpModal();
      } else if (pAct === 'select-all-mix') {
        var currentProd = getProductById(pdpState.prodId);
        var list = getAddonProductsFor(currentProd);
        list.forEach(function (ap) {
          if (ap.id !== currentProd.id) {
            pdpState.checkedAddons[ap.id] = 5;
          }
        });
        renderPdpModal();
      } else if (pAct === 'commit-mix') {
        addProductToCart(pdpState.prodId, pdpState.qty);
        Object.keys(pdpState.checkedAddons).forEach(function (cid) {
          var q = pdpState.checkedAddons[cid] || 0;
          if (q > 0) addProductToCart(cid, q);
        });
        closePdp();
        openCartDrawer();
      }
      return;
    }

    if (
      ev.target.closest('#open-cart-btn') ||
      ev.target.closest('#mobile-open-cart-btn') ||
      ev.target.closest('#bulk-bar-open-cart')
    ) {
      ev.preventDefault();
      openCartDrawer();
      return;
    }

    if (
      ev.target.id === 'close-cart-btn' ||
      ev.target.closest('#close-cart-btn') ||
      ev.target.id === 'empty-close-cart-btn' ||
      ev.target.closest('#empty-close-cart-btn') ||
      ev.target.id === 'cart-drawer'
    ) {
      closeCartDrawer();
      return;
    }

    if (ev.target.id === 'close-pdp-btn' || ev.target.closest('#close-pdp-btn') || ev.target.id === 'pdp-modal') {
      closePdp();
      return;
    }

    // Fallback: clicking anywhere on the card body/image (except interactive controls) opens PDP
    var cardEl = ev.target.closest('.lf-prod-card');
    if (cardEl && !ev.target.closest('button, input, a, .lf-lot-pills')) {
      var fallbackProdId = cardEl.getAttribute('data-prod-id');
      if (fallbackProdId && document.getElementById('departments-container')) {
        ev.preventDefault();
        ev.stopPropagation();
        openPdp(fallbackProdId);
        return;
      }
    }

    if (ev.target.closest('#mobile-search-toggle')) {
      var mBar = document.getElementById('mobile-search-bar');
      if (mBar) {
        mBar.classList.toggle('hidden');
        var mInp = document.getElementById('mobile-catalog-search');
        if (mInp && !mBar.classList.contains('hidden')) mInp.focus();
      }
    }

    if (ev.target.closest('#mobile-toggle-layout-btn')) {
      var nextMode = STATE.viewModeByDept['arabes'] === 'grid' ? 'carousel' : 'grid';
      DEPARTMENTS.forEach(function (d) { STATE.viewModeByDept[d.key] = nextMode; });
      renderCatalog();
    }

    if (ev.target.closest('#clear-search-btn') || ev.target.closest('#empty-clear-search-btn')) {
      STATE.searchQuery = '';
      var dInp = document.getElementById('catalog-search-input');
      var mInp2 = document.getElementById('mobile-catalog-search');
      if (dInp) dInp.value = '';
      if (mInp2) mInp2.value = '';
      renderCatalog();
    }

    var pill = ev.target.closest('.lf-dept-pill');
    if (pill) {
      document.querySelectorAll('.lf-dept-pill').forEach(function (el) {
        el.classList.remove('is-active');
      });
      pill.classList.add('is-active');
    }
  }

  document.addEventListener('click', handleGlobalInteraction, true);
  document.addEventListener('pointerup', function (ev) {
    if (ev.pointerType === 'touch' && (ev.target.closest('[data-action="open-pdp"]') || ev.target.closest('#open-cart-btn') || ev.target.closest('#mobile-open-cart-btn'))) {
      handleGlobalInteraction(ev);
    }
  }, true);

  function bindSearchInputs() {
    var desktopInp = document.getElementById('catalog-search-input');
    var mobileInp = document.getElementById('mobile-catalog-search');
    [desktopInp, mobileInp].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener('input', function () {
        STATE.searchQuery = inp.value;
        if (desktopInp && desktopInp !== inp) desktopInp.value = inp.value;
        if (mobileInp && mobileInp !== inp) mobileInp.value = inp.value;
        if (document.getElementById('departments-container')) {
          renderCatalog();
        }
      });
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && !document.getElementById('departments-container')) {
          ev.preventDefault();
          var base = STORE_DATA.storeUrl || '';
          window.location.href = base + '/catalog?q=' + encodeURIComponent(inp.value.trim());
        }
      });
    });
  }

  // Interactive Spotlight Tracking & CMS Input Bindings
  var heroSec = document.getElementById('hero-section');
  if (heroSec) {
    heroSec.addEventListener('pointermove', function (e) {
      var rect = heroSec.getBoundingClientRect();
      var xPct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
      var yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);
      heroSec.style.setProperty('--mx', xPct + '%');
      heroSec.style.setProperty('--my', yPct + '%');
    });
    heroSec.addEventListener('mouseenter', function () { STATE.heroPaused = true; });
    heroSec.addEventListener('mouseleave', function () { STATE.heroPaused = false; });
  }

  document.addEventListener('input', function (e) {
    if (e.target.id === 'cms-logo-url') {
      STATE.brandMedia.logoUrl = e.target.value;
      saveBrandMedia(STATE.brandMedia);
      renderHeaderLogo();
    } else if (e.target.id === 'cms-logo-height') {
      STATE.brandMedia.logoHeight = parseInt(e.target.value, 10) || 40;
      var hVal = document.getElementById('cms-logo-h-val');
      if (hVal) hVal.textContent = STATE.brandMedia.logoHeight + 'px';
      saveBrandMedia(STATE.brandMedia);
      renderHeaderLogo();
    } else if (e.target.hasAttribute('data-cms-field')) {
      var idx = parseInt(e.target.getAttribute('data-idx') || '0', 10);
      var field = e.target.getAttribute('data-cms-field');
      if (STATE.brandMedia.banners[idx]) {
        STATE.brandMedia.banners[idx][field] = e.target.value;
        saveBrandMedia(STATE.brandMedia);
        renderHero();
      }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'cms-logo-upload' && e.target.files && e.target.files[0]) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        STATE.brandMedia.logoUrl = ev.target.result;
        saveBrandMedia(STATE.brandMedia);
        renderHeaderLogo();
        renderCmsDrawer();
      };
      reader.readAsDataURL(e.target.files[0]);
    } else if (e.target.hasAttribute('data-cms-upload') && e.target.files && e.target.files[0]) {
      var idx = parseInt(e.target.getAttribute('data-idx') || '0', 10);
      var targetField = e.target.getAttribute('data-cms-upload');
      var fReader = new FileReader();
      fReader.onload = function (ev) {
        if (STATE.brandMedia.banners[idx]) {
          STATE.brandMedia.banners[idx][targetField] = ev.target.result;
          saveBrandMedia(STATE.brandMedia);
          renderHero();
          renderCmsDrawer();
        }
      };
      fReader.readAsDataURL(e.target.files[0]);
    }
  });

  // Auto-advance Hero Banner Slider (smooth 100ms tick)
  if (document.getElementById('hero-content-mount')) {
    setInterval(function () {
      if (STATE.heroPaused) return;
      var step = 100 / ((STATE.brandMedia.autoPlayMs || 5500) / 100);
      STATE.heroProgress += step;
      if (STATE.heroProgress >= 100) {
        STATE.heroProgress = 0;
        STATE.activeSlide = (STATE.activeSlide + 1) % STATE.brandMedia.banners.length;
        renderHero();
      } else {
        updateHeroProgressOnly();
      }
    }, 100);
  }

  bindSearchInputs();
  renderHeaderLogo();
  renderHero();
  renderCatalog();
  updateCartBadges();
  renderCartDrawer();
  renderCartPage();
})();
