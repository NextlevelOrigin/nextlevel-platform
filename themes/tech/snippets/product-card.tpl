{% set p = product %}
{% set image = p.featured_image %}
<article class="sn-card" data-product-card>
  <a class="sn-card-link" href="{{ p.url }}" aria-label="{{ p.name }}">
    <span class="sn-card-media">
      {% if p.discount_percent > 0 %}<span class="sn-card-badge">-{{ p.discount_percent }}%</span>{% endif %}
      {% if not p.available %}<span class="sn-card-badge sn-card-badge--out">Esgotado</span>{% endif %}
      {% if image %}
        <img src="{{ image.url }}" alt="{{ p.name }}" width="400" height="400" loading="lazy" decoding="async">
      {% else %}
        <span class="sn-card-placeholder" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.5"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          <small>Imagem do produto</small>
        </span>
      {% endif %}
    </span>
    <h3 class="sn-card-name">{{ p.name }}</h3>
  </a>
  <div class="sn-card-body">
    <div class="sn-card-price">
      {{ p.price | money }}
      {% if p.compare_at_price %}<span class="sn-card-compare">{{ p.compare_at_price | money }}</span>{% endif %}
    </div>
    <div class="sn-card-install">12x de {{ p.installment_cents | money }} sem juros</div>
    <div class="sn-card-pix">{{ p.pix_cents | money }} no Pix</div>
    <button
      class="sn-card-add"
      type="button"
      data-add-to-cart
      data-product-id="{{ p.id }}"
      data-product-name="{{ p.name | replace('"', '&quot;') }}"
      data-product-price="{{ p.price }}"
      data-product-image="{{ image.url | default('') }}"
      data-product-url="{{ p.url }}"
      {% if not p.available %}disabled{% endif %}
    >{% if p.available %}Adicionar{% else %}Esgotado{% endif %}</button>
  </div>
</article>
