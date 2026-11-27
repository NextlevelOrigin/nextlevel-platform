{% set s = section.settings %}
<section class="sn-section sn-apple-acc" id="acessorios-apple" data-carousel>
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Acessórios Apple') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Acessórios para o seu iPhone') }}</h2>
        {% if s.subtitle %}<p class="sn-sec-sub">{{ s.subtitle }}</p>{% endif %}
      </div>
      <div class="sn-carousel-nav">
        <button class="sn-carousel-arrow" type="button" data-carousel-prev aria-label="Anterior">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 5-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="sn-carousel-arrow" type="button" data-carousel-next aria-label="Próximo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9.5 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </header>

    <div class="sn-carousel-track" data-carousel-track>
      {% for block in section.blocks %}
        {% set b = block.settings %}
        {% set image = b.image | settings_image_url('large') %}
        <div class="sn-carousel-item sn-acc-item">
          <article class="sn-card" data-product-card>
            <span class="sn-card-media">
              {% if image %}
                <img src="{{ image }}" alt="{{ b.title }}" width="400" height="400" loading="lazy" decoding="async">
              {% else %}
                <span class="sn-card-placeholder" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="M8 4v16M16 4v16" stroke="currentColor" stroke-width="1.2" opacity=".5"/></svg>
                  <small>Imagem do acessório</small>
                </span>
              {% endif %}
            </span>
            <div class="sn-card-body">
              <h3 class="sn-card-name">{{ b.title }}</h3>
              <div class="sn-card-price">{{ b.price_cents | money }}</div>
              {% if b.note %}<div class="sn-card-install">{{ b.note }}</div>{% endif %}
              <button
                class="sn-card-add"
                type="button"
                data-add-to-cart
                data-product-id="apple-{{ block.id }}"
                data-product-name="{{ b.title | replace('"', '&quot;') }}"
                data-product-price="{{ b.price_cents }}"
                data-product-image="{{ image | default('') }}"
                data-product-url="#acessorios-apple"
              >Adicionar</button>
            </div>
          </article>
        </div>
      {% endfor %}
    </div>

    <p class="sn-acc-note">{{ s.note | default('Não vendemos aparelhos pelo site. Para iPhones, fale com um vendedor no módulo acima.') }}</p>
  </div>
</section>

{% schema %}
{
  "name": "Acessórios Apple",
  "icon": "HeadphonesIcon",
  "wrapper": "section",
  "class": "section section-apple-accessories",
  "blocks": [
    { "type": "accessory" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Acessórios Apple" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Acessórios para o seu iPhone" },
    { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "Capas, cabos, carregadores e proteção. Sem aparelhos." },
    { "type": "setting", "setting_type": "text", "id": "note", "label": "Observação", "default": "Não vendemos aparelhos pelo site. Para iPhones, fale com um vendedor no módulo acima." }
  ]
}
{% endschema %}
