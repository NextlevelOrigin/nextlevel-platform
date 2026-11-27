<nav class="sn-mobile-dock" aria-label="Navegação rápida">
  <a class="sn-dock-item sn-dock-item--active" href="{{ store.url }}">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 11 9-8 9 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5 10v10h14V10" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path></svg>
    <span>Início</span>
  </a>
  <button class="sn-dock-item" type="button" data-nav-open aria-label="Explorar categorias">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"></rect><rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"></rect><rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"></rect><rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"></rect></svg>
    <span>Categorias</span>
  </button>
  <button class="sn-dock-item" type="button" data-dock-search>
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"></circle><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
    <span>Buscar</span>
  </button>
  <a class="sn-dock-item" href="{{ store.cart_url }}">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
    <span>Carrinho</span>
    {% if cart.items_count > 0 %}
      <span class="sn-dock-badge">{{ cart.items_count }}</span>
    {% endif %}
  </a>
</nav>
