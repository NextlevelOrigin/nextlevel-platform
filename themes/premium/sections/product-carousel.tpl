{% set s = section.settings %}
{% set limit = s.limit | default(12) %}
{% set items = collections.primary.products | default([]) | take(limit) %}
<section class="sn-section sn-carousel-section" data-carousel>
  <div class="sn-container">
    <header class="sn-sec-head sn-carousel-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Ofertas') }}</span>
        <div class="sn-carousel-title-row">
          <h2 class="sn-sec-title">{{ s.title | default('Ofertas do dia') }}</h2>
          {% if s.show_timer %}
            <span class="sn-carousel-timer" data-countdown="{{ s.target_date | default('2026-12-12T23:59:59-03:00') }}" aria-label="Tempo restante da oferta">
              <span><b data-countdown-days>00</b><small>d</small></span>
              <span><b data-countdown-hours>00</b><small>h</small></span>
              <span><b data-countdown-minutes>00</b><small>min</small></span>
              <span><b data-countdown-seconds>00</b><small>s</small></span>
            </span>
          {% endif %}
        </div>
        {% if s.subtitle %}<p class="sn-sec-sub">{{ s.subtitle }}</p>{% endif %}
      </div>
      <div class="sn-carousel-nav">
        <a class="sn-sec-link" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Ver mais') }} →</a>
        <button class="sn-carousel-arrow" type="button" data-carousel-prev aria-label="Anterior">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 5-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="sn-carousel-arrow" type="button" data-carousel-next aria-label="Próximo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9.5 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </header>

    <div class="sn-carousel-track" data-carousel-track>
      {% for product in items %}
        {% if s.filter != 'sale' or product.compare_at_price %}
          <div class="sn-carousel-item">
            {% include 'snippets/product-card.tpl' with { product: product } %}
          </div>
        {% endif %}
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Carrossel de produtos",
  "icon": "CarouselIcon",
  "wrapper": "section",
  "class": "section section-carousel",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Ofertas" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Ofertas do dia" },
    { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "" },
    { "type": "setting", "setting_type": "range", "id": "limit", "label": "Quantidade", "min": 4, "max": 24, "step": 4, "default": 12 },
    { "type": "setting", "setting_type": "select", "id": "filter", "label": "Filtro", "options": [
      { "value": "all", "label": "Todos" },
      { "value": "sale", "label": "Somente com desconto" }
    ], "default": "all" },
    { "type": "setting", "setting_type": "toggle", "id": "show_timer", "label": "Mostrar contagem", "default": false },
    { "type": "setting", "setting_type": "text", "id": "target_date", "label": "Data final", "default": "2026-12-12T23:59:59-03:00" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do link", "default": "Ver mais" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link", "default": "/catalog" }
  ]
}
{% endschema %}
