{% set p = product %}
{% set image = p.featured_image %}
<article class="lf-prod-card" data-prod-id="{{ p.id }}">
  <div>
    <a class="lf-card-media block" href="{{ p.url }}" aria-label="{{ p.name }}">
      {% if p.discount_percent > 0 %}
        <span class="lf-badge-topleft lf-badge--margem">-{{ p.discount_percent }}%</span>
      {% elseif not p.available %}
        <span class="lf-badge-topleft lf-badge--caixa">Sob Consulta</span>
      {% else %}
        <span class="lf-badge-topleft lf-badge--giro">Pronta Entrega</span>
      {% endif %}
      {% if image %}
        <img src="{{ image.url }}" alt="{{ p.name }}" width="400" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover">
      {% else %}
        <svg viewBox="0 0 200 200" width="200" height="200" fill="none" aria-hidden="true">
          <rect width="200" height="200" fill="#F1F5F9"/>
          <circle cx="100" cy="100" r="70" fill="#E2E8F0" opacity="0.65"/>
          <rect x="66" y="62" width="68" height="94" rx="18" fill="#0F172A" stroke="#1D4ED8" stroke-width="4"/>
          <rect x="86" y="42" width="28" height="18" rx="4" fill="#FBBF24"/>
        </svg>
      {% endif %}
    </a>
  </div>
  <div class="lf-card-body">
    <div class="lf-card-sku-row">
      <span>SKU {{ p.id | upper | take(8) }}</span>
      <span>Atacado</span>
    </div>
    <h3 class="lf-card-title">
      <a href="{{ p.url }}" class="text-slate-900 no-underline hover:text-blue-700">{{ p.name }}</a>
    </h3>
    <div class="lf-price-panel">
      <div class="lf-price-main-row">
        <span class="lf-price-value">{{ p.price | money }}</span>
        <span class="lf-price-label">por un.</span>
      </div>
      {% if p.compare_at_price %}
        <div class="lf-resale-row">
          <span>Ref. varejo:</span>
          <span>{{ p.compare_at_price | money }}</span>
        </div>
      {% endif %}
    </div>
    <div class="lf-card-actions">
      <button
        type="button"
        class="lf-add-btn"
        data-db-add="{{ p.id }}"
        data-product-name="{{ p.name | replace('"', '&quot;') }}"
        data-product-price="{{ p.price }}"
        data-product-image="{{ image.url | default('') }}"
        data-product-url="{{ p.url }}"
      >Adicionar (1 un)</button>
      <a class="lf-mix-btn no-underline" href="{{ p.url }}" title="Ver produto">Ver</a>
    </div>
  </div>
</article>
