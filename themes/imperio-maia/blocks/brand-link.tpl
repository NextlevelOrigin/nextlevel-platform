{% set s = block.settings %}
{% set label = s.label | default('Categoria') %}
{% set url = s.url | default('#') %}
{% set href = url %}
{% if url and url != '#' and not (url | is_external) %}
  {% set href = store.url ~ url %}
{% endif %}

<a class="sn-brand" href="{{ href }}" {{ block | block_attributes }}>
  <span class="sn-brand-text">{{ label }}</span>
</a>

{% schema %}
{
  "name": "t:names.brand-link",
  "icon": "TagIcon",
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
      "setting_type": "text",
      "id": "url",
      "label": "t:settings.link",
      "default": "#"
    }
  ]
}
{% endschema %}
