{% set s = section.settings %}
<section class="sn-look" aria-label="Complete seu look">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Combine e arrase') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Complete seu look') }}</h2>
        <p class="sn-look-sub">{{ s.subtitle | default('Combinações pensadas para você brilhar do dia à noite.') }}</p>
      </div>
      <a class="sn-sec-link" href="{{ store.url }}/catalog">Ver catálogo →</a>
    </header>

    <div class="sn-look-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <article class="sn-look-card" {{ block | block_attributes }}>
          <a class="sn-look-media" href="{{ store.url }}{{ b.link | default('/catalog') }}" aria-label="{{ b.title }}">
            {% if b.image_1 %}<img src="{{ b.image_1 }}" alt="" loading="lazy" decoding="async">{% endif %}
            {% if b.image_2 %}<img src="{{ b.image_2 }}" alt="" loading="lazy" decoding="async">{% endif %}
          </a>
          <div class="sn-look-body">
            <h3>{{ b.title }}</h3>
            <p>{{ b.subtitle }}</p>
            <div class="sn-look-foot">
              <span class="sn-look-price">{{ b.price_label }}</span>
              <a class="sn-look-cta" href="{{ store.url }}{{ b.link | default('/catalog') }}">{{ b.cta_label | default('Ver look') }}</a>
            </div>
          </div>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Complete o look",
  "icon": "SparklesIcon",
  "wrapper": "section",
  "class": "section section-look",
  "blocks": [
    {
      "type": "look",
      "name": "Look",
      "settings": [
        { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Look fé" },
        { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "Colar + brinco" },
        { "type": "setting", "setting_type": "text", "id": "image_1", "label": "Imagem 1 (URL)", "default": "" },
        { "type": "setting", "setting_type": "text", "id": "image_2", "label": "Imagem 2 (URL)", "default": "" },
        { "type": "setting", "setting_type": "text", "id": "price_label", "label": "Faixa de preço", "default": "A partir de R$ 189" },
        { "type": "setting", "setting_type": "text", "id": "link", "label": "Link", "default": "/catalog" },
        { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do botão", "default": "Ver look" }
      ]
    }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Combine e arrase" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Complete seu look" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Texto", "default": "Combinações pensadas para você brilhar do dia à noite." }
  ]
}
{% endschema %}
