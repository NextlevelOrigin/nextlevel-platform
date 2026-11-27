{% set s = section.settings %}
{% set image = s.image | settings_image_url('large') %}
<section class="sn-section sn-story" id="quem-somos">
  <div class="sn-container sn-story-grid">
    <div class="sn-story-media">
      {% if image %}
        <img src="{{ image }}" alt="{{ s.image_alt | default('Equipe da loja') }}" width="900" height="675" loading="lazy" decoding="async">
      {% endif %}
      <span class="sn-story-seal">{{ s.seal | default('Desde 2020') }}</span>
    </div>
    <div class="sn-story-copy">
      <span class="sn-eyebrow">{{ s.eyebrow | default('Quem somos') }}</span>
      <h2 class="sn-story-title">{{ s.title | default('Nossa empresa') }}</h2>
      <p>{{ s.text | default('Desde 2020, nossa loja leva tecnologia, perfumes e relógios com procedência para todo o Brasil.') }}</p>
      <ul class="sn-story-list">
        {% if s.bullet_1 %}
          <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_1 }}</li>
        {% endif %}
        {% if s.bullet_2 %}
          <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_2 }}</li>
        {% endif %}
        {% if s.bullet_3 %}
          <li><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>{{ s.bullet_3 }}</li>
        {% endif %}
      </ul>
      {% if s.cta_label %}
        <a class="sn-btn sn-btn--outline" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label }}</a>
      {% endif %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Quem somos",
  "icon": "StoreIcon",
  "wrapper": "section",
  "class": "section section-story",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Quem somos" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Nossa empresa" },
    { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Desde 2020, nossa loja leva tecnologia, perfumes e relógios com procedência para todo o Brasil." },
    { "type": "setting", "setting_type": "image_picker", "id": "image", "label": "Imagem", "default": "" },
    { "type": "setting", "setting_type": "text", "id": "image_alt", "label": "Texto alternativo", "default": "Equipe da loja" },
    { "type": "setting", "setting_type": "text", "id": "seal", "label": "Selo", "default": "Desde 2020" },
    { "type": "setting", "setting_type": "text", "id": "bullet_1", "label": "Item 1", "default": "Produtos originais e nota fiscal em todos os pedidos" },
    { "type": "setting", "setting_type": "text", "id": "bullet_2", "label": "Item 2", "default": "Envio para todo o Brasil com acompanhamento" },
    { "type": "setting", "setting_type": "text", "id": "bullet_3", "label": "Item 3", "default": "Troca facilitada em até 7 dias" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do botão", "default": "Conhecer a loja" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link do botão", "default": "/catalog" }
  ]
}
{% endschema %}
