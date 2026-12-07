<!-- MOBILE BOTTOM BAR -->
<nav class="lf-mobile-nav" aria-label="Navegação rápida mobile">
  <a href="{% if template != 'home' %}{{ store.url }}{% endif %}#dept-arabes" class="lf-mnav-item is-active">
    <span>Árabes</span>
  </a>
  <button type="button" id="mobile-toggle-layout-btn" class="lf-mnav-item">
    <span id="mobile-layout-label">Ver Carrossel</span>
  </button>
  <a href="{% if template != 'home' %}{{ store.url }}{% endif %}#unidade-bras" class="lf-mnav-item">
    <span>Loja L2099</span>
  </a>
  <button type="button" id="mobile-open-cart-btn" class="lf-mnav-item">
    <span>Pedido (<strong id="mobile-cart-badge" class="text-emerald-400">0</strong>)</span>
  </button>
</nav>

<!-- STICKY BULK ORDER BAR (DESKTOP & TABLET) -->
<div id="sticky-bulk-bar" class="hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[55] w-[min(920px,calc(100%-24px))] rounded-2xl bg-slate-950/95 text-white border border-slate-700/90 shadow-2xl px-4 py-2.5 flex items-center justify-between gap-3 backdrop-blur-md">
  <div class="flex items-center gap-4 min-w-0">
    <div>
      <div class="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Lote Selecionado</div>
      <div class="text-xs sm:text-sm font-extrabold tabular"><span id="bulk-bar-units">0</span> un • <span id="bulk-bar-subtotal" class="text-sky-300">R$ 0,00</span></div>
    </div>
    <div class="hidden sm:block pl-4 border-l border-slate-800">
      <div class="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">Lucro Estimado</div>
      <div id="bulk-bar-profit" class="text-xs sm:text-sm font-extrabold text-emerald-400 tabular">+R$ 0,00</div>
    </div>
  </div>
  <div class="flex items-center gap-2 shrink-0">
    <button type="button" id="bulk-bar-open-cart" class="h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition">
      Revisar Pedido
    </button>
  </div>
</div>

<!-- PRODUCT DETAIL MODAL (PDP) -->
<div class="lf-backdrop lf-pdp-backdrop" id="pdp-modal" role="dialog" aria-modal="true" aria-labelledby="pdp-title">
  <div class="lf-pdp-sheet" id="pdp-modal-body"></div>
</div>

<!-- WHOLESALE ORDER DRAWER -->
<div class="lf-backdrop lf-drawer-backdrop" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Resumo do pedido">
  <aside class="lf-drawer-panel" id="cart-drawer-body"></aside>
</div>

<!-- CLIENT MEDIA MANAGER DRAWER (LOGO & HERO BANNERS) -->
<div class="lf-backdrop lf-drawer-backdrop" id="cms-drawer" role="dialog" aria-modal="true" aria-label="Gerenciador de Logo e Banners">
  <aside class="lf-drawer-panel" id="cms-drawer-body"></aside>
</div>
