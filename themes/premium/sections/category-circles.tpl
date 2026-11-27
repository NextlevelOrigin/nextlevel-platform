{% set s = section.settings %}
{% set eyebrow = s.eyebrow | default('Departamentos') %}
{% set title = s.title | default('Encontre rápido o que precisa') %}
{% set subtitle = s.subtitle | default('Eletrônicos, áudio, relógios, câmeras, perfumes, cabos, utilidades e muito mais.') %}

<section class="sn-categories" aria-label="{{ title }}">
  <span class="sn-cats-tech" aria-hidden="true"></span>
  <div class="sn-container">
    <header class="sn-cats-head">
      <span class="sn-cats-eyebrow">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>
        {{ eyebrow }}
      </span>
      <h2 class="sn-cats-title">{{ title }}</h2>
      {% if subtitle %}<p class="sn-cats-subtitle">{{ subtitle }}</p>{% endif %}
    </header>

    <div class="sn-cats-track">
      {% for block in section.blocks %}
        {% include 'blocks/' ~ block.type ~ '.tpl' with { block: block } %}
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "t:names.category-circles",
  "icon": "GridIcon",
  "wrapper": "section",
  "class": "section section-category-circles",
  "blocks": [
    { "type": "category-circle" }
  ],
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "eyebrow",
      "label": "t:settings.eyebrow",
      "default": "Departamentos"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "t:settings.title",
      "default": "Encontre rápido o que precisa"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "subtitle",
      "label": "t:settings.subtitle",
      "default": "Eletrônicos, áudio, relógios, câmeras, perfumes, cabos, utilidades e muito mais."
    }
  ]
}
{% endschema %}
