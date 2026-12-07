{% set s = section.settings %}
{% set image = s.image | settings_image_url('large') %}
<section class="sn-section sn-about" id="nossa-empresa">
  <div class="sn-container sn-about-grid">
    <div class="sn-about-media">
      {% if image %}
        <img src="{{ image }}" alt="{{ s.image_alt | default('Imagem da empresa') }}" width="900" height="720" loading="lazy" decoding="async">
      {% else %}
        <span class="sn-about-placeholder" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.4"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          <small>Imagem da empresa no painel</small>
        </span>
      {% endif %}
      <span class="sn-about-seal">{{ s.seal | default('Desde 2020') }}</span>
    </div>

    <div class="sn-about-copy">
      <span class="sn-eyebrow">{{ s.eyebrow | default('Nossa empresa') }}</span>
      <h2 class="sn-about-title">{{ s.title | default('Uma empresa feita para abastecer a sua') }}</h2>
      <p class="sn-about-text">{{ s.text | default('Desde 2020, atendemos lojistas de todo o Brasil com tecnologia, perfumes e relógios de procedência. Cada pedido é conferido e embalado com cuidado.') }}</p>

      <div class="sn-about-stats">
        {% for block in section.blocks %}
          {% set b = block.settings %}
          <div class="sn-about-stat" {{ block | block_attributes }}>
            <strong>{{ b.value }}</strong>
            <span>{{ b.label }}</span>
          </div>
        {% endfor %}
      </div>

      <ul class="sn-about-list">
        {% if s.bullet_1 %}<li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_1 }}</li>{% endif %}
        {% if s.bullet_2 %}<li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_2 }}</li>{% endif %}
        {% if s.bullet_3 %}<li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_3 }}</li>{% endif %}
      </ul>

      <a class="sn-btn sn-btn--outline" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Conhecer o catálogo') }}</a>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Nossa empresa",
  "icon": "StoreIcon",
  "wrapper": "section",
  "class": "section section-about",
  "blocks": [
    { "type": "stat" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Nossa empresa" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Uma empresa feita para abastecer a sua" },
    { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Desde 2020, atendemos lojistas de todo o Brasil com tecnologia, perfumes e relógios de procedência. Cada pedido é conferido e embalado com cuidado." },
    { "type": "setting", "setting_type": "image_picker", "id": "image", "label": "Imagem (opcional)" },
    { "type": "setting", "setting_type": "text", "id": "image_alt", "label": "Texto alternativo", "default": "Imagem da empresa" },
    { "type": "setting", "setting_type": "text", "id": "seal", "label": "Selo", "default": "Desde 2020" },
    { "type": "setting", "setting_type": "text", "id": "bullet_1", "label": "Item 1", "default": "Produtos originais e nota fiscal em todos os pedidos" },
    { "type": "setting", "setting_type": "text", "id": "bullet_2", "label": "Item 2", "default": "Envio para todo o Brasil com acompanhamento" },
    { "type": "setting", "setting_type": "text", "id": "bullet_3", "label": "Item 3", "default": "Troca facilitada em até 7 dias" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do botão", "default": "Conhecer o catálogo" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link do botão", "default": "/catalog" }
  ]
}
{% endschema %}
