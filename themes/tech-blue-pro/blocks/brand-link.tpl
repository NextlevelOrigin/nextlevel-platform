{% set s = block.settings %}
{% set label = s.label | default('Departamento') %}
{% set url = s.url | default('#dept-arabes') %}
{% set href = url %}
{% if template != 'home' and (url | take(1) == '#') %}
  {% set href = store.url ~ url %}
{% elseif url and not (url | take(1) == '#') and not (url | is_external) %}
  {% set href = store.url ~ url %}
{% endif %}

<a class="lf-dept-pill{% if s.active %} is-active{% endif %}" href="{{ href }}" {{ block | block_attributes }}>{{ label }}</a>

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
      "default": "Departamento"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "url",
      "label": "t:settings.link",
      "default": "#dept-arabes"
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "active",
      "label": "Ativo",
      "default": false
    }
  ]
}
{% endschema %}
