{% set s = section.settings %}
<section class="sn-care" aria-label="Cuidados com a semi joia">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Cuidados') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Para brilhar por muito mais tempo') }}</h2>
        <p class="sn-care-sub">{{ s.subtitle | default('Pequenos cuidados mantêm o banho de ouro e prata como novos.') }}</p>
      </div>
    </header>

    <div class="sn-care-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <article class="sn-care-card" {{ block | block_attributes }}>
          <span class="sn-care-glyph" aria-hidden="true">✦</span>
          <h3>{{ b.title }}</h3>
          <p>{{ b.text }}</p>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Cuidados com a peça",
  "icon": "LeafIcon",
  "wrapper": "section",
  "class": "section section-care",
  "blocks": [
    {
      "type": "care",
      "name": "Cuidado",
      "settings": [
        { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Por último, sempre" },
        { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Coloque a semi joia depois do perfume e dos cremes." }
      ]
    }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Cuidados" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Para brilhar por muito mais tempo" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Texto", "default": "Pequenos cuidados mantêm o banho de ouro e prata como novos." }
  ]
}
{% endschema %}
