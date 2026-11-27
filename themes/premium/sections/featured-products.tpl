{% set s = section.settings %}
{% set limit = s.limit | default(8) %}
{% set items = collections.primary.products | default([]) | take(limit) %}
{% if items | length > 0 %}
  <section class="sn-section sn-featured" id="destaques">
    <div class="sn-container">
      <header class="sn-sec-head">
        <div>
          <span class="sn-eyebrow">{{ s.eyebrow | default('Mais vendidos') }}</span>
          <h2 class="sn-sec-title">{{ s.title | default('Os favoritos da loja') }}</h2>
          {% if s.subtitle %}<p class="sn-sec-sub">{{ s.subtitle }}</p>{% endif %}
        </div>
        <a class="sn-sec-link" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Ver todos') }} →</a>
      </header>
      <div class="sn-product-grid">
        {% for product in items %}
          {% include 'snippets/product-card.tpl' with { product: product } %}
        {% endfor %}
      </div>
    </div>
  </section>
{% endif %}

{% schema %}
{
  "name": "Vitrine de produtos",
  "icon": "ProductsIcon",
  "wrapper": "section",
  "class": "section section-featured",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Mais vendidos" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Os favoritos da loja" },
    { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "Produtos com pronta entrega e nota fiscal." },
    { "type": "setting", "setting_type": "range", "id": "limit", "label": "Quantidade", "min": 4, "max": 12, "step": 4, "default": 8 },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do link", "default": "Ver todos" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link", "default": "/catalog" }
  ]
}
{% endschema %}
