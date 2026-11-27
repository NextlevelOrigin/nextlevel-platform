{% set s = block.settings %}
{% set label = s.label | default('Categoria') %}
{% set image_url = s.image | settings_image_url('large') %}
{% if not image_url %}{% set image_url = '/themes/imperio-maia/static/img/cats/colares.svg' %}{% endif %}
{% set link = s.link | default('#') %}
{% set cta = s.cta_label | default('Ver produtos') %}
{% set href = link %}
{% if link and link != '#' and not (link | is_external) %}
  {% set href = store.url ~ link %}
{% endif %}

<a class="sn-cat" href="{{ href }}" {{ block | block_attributes }}>
  <span class="sn-cat-media">
    <img src="{{ image_url }}" alt="{{ label }}" width="240" height="240" loading="lazy" decoding="async">
  </span>
  <span class="sn-cat-label">{{ label }}</span>
</a>

{% schema %}
{
  "name": "t:names.category-circle",
  "icon": "CircleIcon",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "label",
      "label": "t:settings.label",
      "default": "Categoria"
    },
    {
      "type": "setting",
      "setting_type": "image_picker",
      "id": "image",
      "label": "t:settings.image"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "link",
      "label": "t:settings.link",
      "default": "#"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_label",
      "label": "t:settings.cta_label",
      "default": "Ver produtos"
    }
  ]
}
{% endschema %}
