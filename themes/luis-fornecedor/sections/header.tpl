{% set s = section.settings %}
{% set nav_base = '' %}
{% if template != 'home' %}{% set nav_base = store.url %}{% endif %}

<div class="lf-top-notice">
  <div class="lf-container py-1.5 flex items-center justify-between gap-3 text-[11px]">
    <div class="inline-flex items-center gap-1.5 shrink-0 text-emerald-300 font-bold">
      <span class="lf-live-dot" aria-hidden="true"></span>
      <span>{{ s.live_badge | default('Atacado Tech Brás') }}</span>
    </div>

    <div class="lf-ticker-wrap" aria-label="Avisos comerciais">
      <div class="lf-ticker-track">
        <span><strong class="text-amber-300">{{ s.ticker_highlight | default('BOAS FESTAS COM LUIS FORNECEDOR:') }}</strong> {{ s.ticker_1 | default('Grade aberta a partir de 1 un • Ônibus de excursão fixo R$ 50,00') }}</span>
        <span>•</span>
        <span>{{ s.ticker_2 | default('Perfumes Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml • Cremes Livence • Bodysplash') }}</span>
        <span>•</span>
        <span>{{ s.ticker_3 | default('Circuito de Compras — Rua São Caetano, 812, Brás (2º andar, Corredor D Azul) • Seg a Sex, 8h às 16h') }}</span>
        <span>•</span>
        <span aria-hidden="true"><strong class="text-amber-300">{{ s.ticker_highlight | default('BOAS FESTAS COM LUIS FORNECEDOR:') }}</strong> {{ s.ticker_1 | default('Grade aberta a partir de 1 un • Ônibus de excursão fixo R$ 50,00') }}</span>
        <span aria-hidden="true">•</span>
        <span aria-hidden="true">{{ s.ticker_2 | default('Perfumes Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml • Cremes Livence • Bodysplash') }}</span>
        <span aria-hidden="true">•</span>
        <span aria-hidden="true">{{ s.ticker_3 | default('Circuito de Compras — Rua São Caetano, 812, Brás (2º andar, Corredor D Azul) • Seg a Sex, 8h às 16h') }}</span>
      </div>
    </div>

    <button type="button" id="open-cms-btn" class="shrink-0 px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[10px] font-bold text-sky-300 transition" title="Configurar Logo e Banners pelo sistema">
      ⚙ Logo &amp; Banners
    </button>
  </div>
</div>

<div class="lf-container pt-2.5 pb-1.5">
  <div class="flex items-center justify-between gap-2.5">
    <!-- DYNAMIC BRAND LOGO MOUNT (RENDERS CLIENT SYSTEM LOGO OR FALLBACK) -->
    <a href="{% if template == 'home' %}#topo{% else %}{{ store.url }}{% endif %}" id="header-brand-mount" class="lf-brand-lockup shrink-0" aria-label="{{ store.name | default('Luis Fornecedor') }} — Página inicial">
      {% if store.logo %}
        <img src="{{ store.logo }}" alt="{{ store.name }}" class="lf-brand-custom-img" id="header-custom-logo-img">
        <div class="lf-brand-wordmark hidden sm:flex">
          <span class="lf-brand-sub">{{ settings.brand_tagline | default('LOJA L2099 • BRÁS SP') }}</span>
        </div>
      {% else %}
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="lfArrowGradTopSsr" x1="4" y1="38" x2="40" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1D4ED8"/>
              <stop offset="55%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#93C5FD"/>
            </linearGradient>
          </defs>
          <rect x="1.5" y="1.5" width="41" height="41" rx="11" fill="#0F172A" stroke="#1E3A8A" stroke-width="1.5"/>
          <path d="M9 31C14 34 25 32 33 21" stroke="url(#lfArrowGradTopSsr)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M13 24V13h10l-3.5 3.5L26 23l-4.5 4.5-6.5-6.5L13 24Z" fill="url(#lfArrowGradTopSsr)"/>
          <path d="M25 11h9v9l-3-3-6 6-3-3 6-6-3-3Z" fill="#E2E8F0"/>
        </svg>
        <div class="lf-brand-wordmark">
          <span class="lf-brand-title">{{ settings.brand_name | default('LUIS FORNECEDOR') }}</span>
          <span class="lf-brand-sub">{{ settings.brand_tagline | default('LOJA L2099 • BRÁS SP') }}</span>
        </div>
      {% endif %}
    </a>

    <!-- Search Input -->
    <div class="hidden sm:flex flex-1 max-w-md mx-2">
      <label class="relative w-full">
        <span class="sr-only">Buscar perfume árabe, creme, bodysplash, smartwatch ou SKU</span>
        <input type="search" id="catalog-search-input" placeholder="{{ s.search_placeholder | default('Buscar árabe, creme, bodysplash, smartwatch ou SKU...') }}" class="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
          <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </label>
    </div>

    <!-- Order Bag Button -->
    <div class="flex items-center gap-2 shrink-0">
      <button type="button" id="mobile-search-toggle" class="sm:hidden w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-200" aria-label="Buscar no catálogo">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
          <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>

      <button type="button" id="open-cart-btn" class="h-10 px-3 sm:px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition shrink-0" aria-label="Abrir pedido">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M6 7h12l1 13H5L6 7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
          <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span>Meu Pedido</span>
        <span id="header-cart-badge" class="min-w-[20px] h-5 px-1.5 rounded-full bg-slate-950 text-white text-[11px] font-extrabold inline-flex items-center justify-center">{{ cart.items_count | default(0) }}</span>
      </button>
    </div>
  </div>

  <div id="mobile-search-bar" class="hidden sm:hidden pt-2">
    <input type="search" id="mobile-catalog-search" placeholder="Buscar árabe, creme, bodysplash, smartwatch..." class="w-full h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none">
  </div>

  <!-- Horizontal Department Navigation with Árabes, Cremes, Bodysplash + Smartwatches & Eletrônicos -->
  <nav class="lf-dept-scroller" aria-label="Departamentos do catálogo">
    {% if section.blocks | length > 0 %}
      {% for block in section.blocks %}
        {% include 'blocks/brand-link.tpl' with { block: block } %}
      {% endfor %}
      <select class="lf-cat-select" onchange="if(this.value)location.href=this.value" aria-label="Escolher categoria">
        <option value="" disabled selected>Escolher categoria</option>
        {% for block in section.blocks %}
          {% set b = block.settings %}
          <option value="{{ b.url | default('#') }}">{{ b.label }}</option>
        {% endfor %}
      </select>
    {% else %}
      <a href="{{ nav_base }}#dept-arabes" class="lf-dept-pill is-active">Árabes</a>
      <a href="{{ nav_base }}#dept-cremes" class="lf-dept-pill">Cremes</a>
      <a href="{{ nav_base }}#dept-bodysplash" class="lf-dept-pill">Bodysplash</a>
      <a href="{{ nav_base }}#dept-smartwatches" class="lf-dept-pill">Smartwatches</a>
      <a href="{{ nav_base }}#dept-eletronicos" class="lf-dept-pill">Eletrônicos &amp; Áudio</a>
      <a href="{{ nav_base }}#dept-utilidades" class="lf-dept-pill">Variedades &amp; Kits</a>
      <a href="{{ nav_base }}#unidade-bras" class="lf-dept-pill">Loja L2099 Brás</a>
    {% endif %}
  </nav>
</div>

{% schema %}
{
  "name": "Cabeçalho Luis Fornecedor",
  "icon": "HeaderIcon",
  "wrapper": "div",
  "class": "section section-header",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "live_badge",
      "label": "Selo ao vivo",
      "default": "LOJA L2099 ATIVA"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "ticker_highlight",
      "label": "Destaque do ticker",
      "default": "BOAS FESTAS COM LUIS FORNECEDOR:"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "ticker_1",
      "label": "Aviso 1 do ticker",
      "default": "Grade aberta a partir de 1 un • Ônibus de excursão fixo R$ 50,00"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "ticker_2",
      "label": "Aviso 2 do ticker",
      "default": "Perfumes Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml • Cremes Livence • Bodysplash"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "ticker_3",
      "label": "Aviso 3 do ticker",
      "default": "Circuito de Compras — Rua São Caetano, 812, Brás (2º andar, Corredor D Azul) • Seg a Sex, 8h às 16h"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "search_placeholder",
      "label": "Placeholder da busca",
      "default": "Buscar árabe, creme, bodysplash, smartwatch ou SKU..."
    }
  ],
  "blocks": [
    {
      "type": "brand-link"
    }
  ]
}
{% endschema %}
