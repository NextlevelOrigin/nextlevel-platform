{% set s = section.settings %}
{% set limit = s.limit | default(20) %}
{% set items = collections.primary.products | default([]) | take(limit) %}
<section class="sn-section sn-express" id="atacado-express" data-express>
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow sn-express-eyebrow">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
          {{ s.eyebrow | default('Atacado Express') }}
        </span>
        <h2 class="sn-sec-title">{{ s.title | default('Novidades para sua revenda') }}</h2>
        <p class="sn-sec-sub">{{ s.subtitle | default('Reponha o estoque em minutos: filtre por categoria e preço, escolha as quantidades e adicione tudo de uma vez.') }}</p>
      </div>
      <a class="sn-sec-link" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Ver catálogo') }} →</a>
    </header>

    <div class="sn-express-toolbar">
      <label class="sn-express-field">
        <span>Categoria</span>
        <select data-express-category>
          <option value="">Todas as categorias</option>
          {% for category in categories %}
            <option value="{{ category.id }}">{{ category.name }}</option>
          {% endfor %}
        </select>
      </label>

      <label class="sn-express-field sn-express-price">
        <span>Preço até <b data-express-price-label>—</b></span>
        <input type="range" min="0" max="200000" step="1000" value="200000" data-express-price>
      </label>

      <div class="sn-express-actions">
        <span class="sn-express-count" data-express-count>0 itens</span>
        <button class="sn-express-add" type="button" data-express-add disabled>Adicionar ao carrinho</button>
      </div>
    </div>

    <div class="sn-express-grid" data-express-grid>
      {% for product in items %}
        <article
          class="sn-mini-card"
          data-express-card
          data-category="{{ product.category_id | default('') }}"
          data-price="{{ product.price }}"
        >
          <a class="sn-mini-media" href="{{ product.url }}" aria-label="{{ product.name }}">
            {% if product.discount_percent > 0 %}<span class="sn-mini-badge">-{{ product.discount_percent }}%</span>{% endif %}
            {% if product.featured_image %}
              <img src="{{ product.featured_image.url }}" alt="{{ product.name }}" width="400" height="400" loading="lazy" decoding="async">
            {% else %}
              <span class="sn-mini-placeholder" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.5"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              </span>
            {% endif %}
          </a>

          <div class="sn-mini-body">
            <a class="sn-mini-name" href="{{ product.url }}">{{ product.name }}</a>
            <div class="sn-mini-price">
              {{ product.price | money }}
              {% if product.compare_at_price %}<s>{{ product.compare_at_price | money }}</s>{% endif %}
            </div>
            <div class="sn-mini-meta">12x {{ product.installment_cents | money }} sem juros</div>
            <div class="sn-mini-pix">{{ product.pix_cents | money }} no Pix</div>

            <div class="sn-mini-flags">
              {% if product.available %}
                <span class="sn-mini-stock"><i aria-hidden="true"></i>Pronta entrega</span>
              {% else %}
                <span class="sn-mini-out">Esgotado</span>
              {% endif %}
              {% if product.free_shipping %}<span class="sn-mini-ship">Frete grátis</span>{% endif %}
            </div>

            <div class="sn-mini-actions">
              <div class="sn-mini-qty">
                <button type="button" data-express-minus aria-label="Diminuir" {% if not product.available %}disabled{% endif %}>−</button>
                <span data-express-qty>0</span>
                <button type="button" data-express-plus aria-label="Aumentar" {% if not product.available %}disabled{% endif %}>+</button>
              </div>
              <button
                class="sn-mini-add"
                type="button"
                data-express-card-add
                data-product-id="{{ product.id }}"
                data-product-name="{{ product.name | replace('"', '&quot;') }}"
                data-product-price="{{ product.price }}"
                data-product-image="{{ product.featured_image.url | default('') }}"
                data-product-url="{{ product.url }}"
                {% if not product.available %}disabled{% endif %}
              >Adicionar</button>
            </div>
          </div>
        </article>
      {% endfor %}
    </div>

    <div class="sn-express-empty" data-express-empty hidden>
      <strong>Nenhum produto com esses filtros.</strong>
      <span>Ajuste a categoria ou o preço para ver mais itens.</span>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Atacado Express",
  "icon": "FlashIcon",
  "wrapper": "section",
  "class": "section section-express",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Atacado Express" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Novidades para sua revenda" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Subtítulo", "default": "Reponha o estoque em minutos: filtre por categoria e preço, escolha as quantidades e adicione tudo de uma vez." },
    { "type": "setting", "setting_type": "range", "id": "limit", "label": "Quantidade", "min": 5, "max": 30, "step": 5, "default": 20 },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do link", "default": "Ver catálogo" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link", "default": "/catalog" }
  ]
}
{% endschema %}
