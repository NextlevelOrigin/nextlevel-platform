{% set s = section.settings %}
{% set p = product %}
<section class="sn-pdp">
  <div class="sn-container">
    <nav class="sn-breadcrumb" aria-label="Você está aqui">
      <a href="{{ store.url }}">Início</a>
      <span aria-hidden="true">/</span>
      <a href="{{ store.url }}/catalog">Catálogo</a>
      <span aria-hidden="true">/</span>
      <span>{{ p.name }}</span>
    </nav>

    <div class="sn-pdp-grid">
      <div class="sn-pdp-gallery" data-gallery>
        <div class="sn-pdp-main">
          {% if p.discount_percent > 0 %}<span class="sn-pdp-badge">-{{ p.discount_percent }}%</span>{% endif %}
          {% if p.images | length > 0 %}
            <img data-gallery-main src="{{ p.images[0].url }}" alt="{{ p.name }}" width="900" height="900" fetchpriority="high" decoding="async">
          {% else %}
            <span class="sn-pdp-noimg" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.5"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              <small>Imagem do produto</small>
            </span>
          {% endif %}
        </div>
        {% if p.images | length > 1 %}
          <div class="sn-pdp-thumbs" role="list">
            {% for image in p.images %}
              <button
                type="button"
                class="sn-pdp-thumb{% if loop.first %} is-active{% endif %}"
                data-gallery-thumb
                data-src="{{ image.url }}"
                aria-label="Ver imagem {{ loop.index }}"
                role="listitem"
              >
                <img src="{{ image.url }}" alt="" width="120" height="120" loading="lazy">
              </button>
            {% endfor %}
          </div>
        {% endif %}
      </div>

      <div class="sn-pdp-info">
        <span class="sn-pdp-kicker">
          {% if p.free_shipping %}Frete grátis{% elseif p.has_stock %}Pronta entrega{% else %}Sob encomenda{% endif %}
        </span>
        <h1 class="sn-pdp-title">{{ p.name }}</h1>

        <div class="sn-pdp-price">
          {{ p.price | money }}
          {% if p.compare_at_price %}<span class="sn-pdp-compare">{{ p.compare_at_price | money }}</span>{% endif %}
        </div>
        <p class="sn-pdp-install">12x de {{ p.installment_cents | money }} sem juros</p>
        <p class="sn-pdp-pix">{{ p.pix_cents | money }} no Pix</p>

        <div class="sn-mp-benefits">
          <span class="sn-mp-mark" aria-hidden="true"><i></i></span>
          <ul>
            <li>Pague à vista no <b>Pix</b> com descontos e aprovação imediata</li>
            <li>Ou parcele <b>sem cartão</b> com o Mercado Pago</li>
          </ul>
        </div>

        {% if p.has_stock %}
          <p class="sn-pdp-stock is-in"><i aria-hidden="true"></i>Disponível para envio imediato</p>
        {% else %}
          <p class="sn-pdp-stock is-out"><i aria-hidden="true"></i>Esgotado no momento</p>
        {% endif %}

        <div class="sn-pdp-live" data-live-pulse data-product-seed="{{ p.id }}" data-base-viewers="{{ s.product_viewers | default(46) }}" data-base-buying="{{ s.product_buying | default(9) }}">
          <span class="sn-live-dot" aria-hidden="true"></span>
          <span><b data-live-viewers>{{ s.product_viewers | default(46) }}</b> viram este produto hoje</span>
          <em aria-hidden="true">·</em>
          <span><b data-live-buying>{{ s.product_buying | default(9) }}</b> comprando agora</span>
        </div>

        <div class="sn-pdp-cep" style="margin: 18px 0; padding: 14px 16px; border: 2px solid var(--sn-accent); border-radius: 12px; background: rgba(30, 123, 255, .06);">
          <span class="sn-pdp-cep-label" style="display: block; margin-bottom: 8px; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--sn-accent);">Calcular frete e prazo</span>
          <div class="sn-pdp-cep-row" style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <input type="text" class="sn-pdp-cep-input" placeholder="CEP" maxlength="9" style="flex: 1; min-width: 120px; height: 44px; padding: 0 12px; border: 1px solid var(--sn-line); border-radius: 8px; background: #FFFFFF; color: var(--sn-text); font-size: 15px; letter-spacing: .06em;">
            <button type="button" class="sn-pdp-cep-btn" style="height: 44px; padding: 0 18px; border: 0; border-radius: 8px; background: var(--sn-accent); color: #FFFFFF; font-size: 13px; font-weight: 800; white-space: nowrap;">Calcular</button>
          </div>
          <div class="sn-pdp-cep-result" style="margin-top: 8px; font-size: 13px; color: var(--sn-muted); min-height: 20px;"></div>
          <div class="sn-pdp-cep-options" style="margin-top: 8px; font-size: 12px; color: var(--sn-text-soft);">
            <span style="display: inline-flex; align-items: center; gap: 6px; margin-right: 12px;"><i style="width:6px;height:6px;border-radius:50%;background:var(--sn-success);"></i> SuperFrete / Melhor Envio</span>
            <span style="display: inline-flex; align-items: center; gap: 6px;"><i style="width:6px;height:6px;border-radius:50%;background:var(--sn-accent);"></i> Ônibus de excursão (Brás)</span>
          </div>
        </div>

        <div class="sn-pdp-actions">
          <button
            class="sn-btn sn-btn--primary sn-btn--block"
            type="button"
            data-add-to-cart
            data-product-id="{{ p.id }}"
            data-product-name="{{ p.name | replace('"', '&quot;') }}"
            data-product-price="{{ p.price }}"
            data-product-image="{{ p.featured_image.url | default('') }}"
            data-product-url="{{ p.url }}"
            {% if not p.has_stock %}disabled{% endif %}
          >{% if p.has_stock %}Adicionar à sacola{% else %}Esgotado{% endif %}</button>
          <button class="sn-btn sn-btn--ghost sn-btn--block" type="button" data-buy-now data-cart-url="{{ store.cart_url }}" {% if not p.has_stock %}disabled{% endif %}>
            Comprar agora
          </button>
        </div>

        {% if store.whatsapp_url %}
          <a class="sn-pdp-wa" href="{{ store.whatsapp_url }}?text=Ol%C3%A1%21%20Tenho%20interesse%20em%20um%20produto." target="_blank" rel="noopener">
            Prefere falar no WhatsApp? Atendimento humano.
          </a>
        {% endif %}

        <div class="sn-pdp-social">
          <span class="sn-cart-avatars" aria-hidden="true"><i>A</i><i>M</i><i>J</i><i>+</i></span>
          <p><b>{{ s.clients_count | default('19.130') }}</b> clientes já compraram aqui.<br><small>Compra segura, nota fiscal e troca em 7 dias.</small></p>
        </div>

        {% if s.show_trust %}
          <ul class="sn-pdp-trust">
            <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.6"/></svg>Produto original com nota fiscal</li>
            <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Troca em até 7 dias</li>
            <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h3.5l3 3V16H14z" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/></svg>Envio para todo o Brasil</li>
          </ul>
        {% endif %}

        <div class="sn-pdp-accordions">
          <details open>
            <summary>Descrição</summary>
            <div class="sn-pdp-richtext">
              {% if p.description %}{{ p.description | raw }}{% else %}<p>Descrição em breve.</p>{% endif %}
            </div>
          </details>
          <details>
            <summary>Envio e prazo</summary>
            <div class="sn-pdp-richtext">
              <p>Enviamos para todo o Brasil. O prazo é confirmado no atendimento após a compra.</p>
            </div>
          </details>
          <details>
            <summary>Trocas e devoluções</summary>
            <div class="sn-pdp-richtext">
              <p>Você tem até 7 dias para solicitar a troca ou devolução, conforme o Código de Defesa do Consumidor.</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  </div>
</section>

{% if s.show_related and related | length > 0 %}
  <section class="sn-section sn-related">
    <div class="sn-container">
      <header class="sn-sec-head">
        <div>
          <span class="sn-eyebrow">Você também pode gostar</span>
          <h2 class="sn-sec-title">Produtos relacionados</h2>
        </div>
        <a class="sn-sec-link" href="{{ store.url }}/catalog">Ver catálogo →</a>
      </header>
      <div class="sn-product-grid">
        {% for item in related | take(4) %}
          {% include 'snippets/product-card.tpl' with { product: item } %}
        {% endfor %}
      </div>
    </div>
  </section>
{% endif %}

<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": {{ p.name | json_encode | raw }},
    "description": {{ p.description | json_encode | raw }},
    "image": [{% for image in p.images %}{{ image.url | json_encode | raw }}{% if not loop.last %},{% endif %}{% endfor %}],
    "offers": {
      "@type": "Offer",
      "priceCurrency": "BRL",
      "price": {{ p.price_value }},
      "availability": "https://schema.org/{% if p.has_stock %}InStock{% else %}OutOfStock{% endif %}",
      "url": {{ p.url | json_encode | raw }}
    }
  }
</script>

{% schema %}
{
  "name": "Produto principal",
  "icon": "ProductIcon",
  "wrapper": "section",
  "class": "section section-product",
  "settings": [
    { "type": "setting", "setting_type": "toggle", "id": "show_trust", "label": "Mostrar selos", "default": true },
    { "type": "setting", "setting_type": "text", "id": "clients_count", "label": "Clientes atendidos", "default": "19.130" },
    { "type": "setting", "setting_type": "number", "id": "product_viewers", "label": "Visitas de hoje (base)", "default": 46 },
    { "type": "setting", "setting_type": "number", "id": "product_buying", "label": "Comprando agora (base)", "default": 9 },
    { "type": "setting", "setting_type": "toggle", "id": "show_related", "label": "Mostrar relacionados", "default": true }
  ]
}
{% endschema %}
