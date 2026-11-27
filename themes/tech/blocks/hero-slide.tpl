{% set s = block.settings %}
{% set image_url = s.image | settings_image_url('large') %}
{% set mobile_image_url = s.mobile_image | settings_image_url('large') %}
{% if not image_url and mobile_image_url %}{% set image_url = mobile_image_url %}{% endif %}
{% set link = s.link | default('/catalog') %}
{% set href = link %}
{% if link and link != '#' and not (link | is_external) %}
  {% set href = store.url ~ link %}
{% endif %}
{% set alt = s.alt | default('Destaque da loja') %}
{% set festive = s.festive | default(true) %}
{% set kicker = s.kicker | default('') %}
{% set title = s.title | default('') %}
{% set subtitle = s.subtitle | default('') %}
{% set content_align = s.content_align | default('left') %}

<div
  class="sn-slide {% if is_first %}is-active{% endif %}{% if festive %} sn-slide-festive{% endif %}"
  data-slide
  aria-hidden="{% if is_first %}false{% else %}true{% endif %}"
  {{ block | block_attributes }}
>
  <a class="sn-slide-link" href="{{ href }}" {% if not is_first %}tabindex="-1"{% endif %}>
    {% if image_url %}
      <picture>
        {% if mobile_image_url %}<source media="(max-width: 768px)" srcset="{{ mobile_image_url }}">{% endif %}
        <img
          class="sn-slide-image"
          src="{{ image_url }}"
          alt="{{ alt }}"
          {% if is_first %}loading="eager" fetchpriority="high"{% else %}loading="lazy"{% endif %}
          decoding="async"
        >
      </picture>
    {% else %}
      <span class="sn-slide-empty" aria-hidden="true"></span>
    {% endif %}
    {% if festive %}
      <span class="sn-slide-lights" aria-hidden="true"></span>
      <span class="sn-slide-snow" aria-hidden="true"></span>
    {% endif %}
  </a>

  {% if kicker or title or subtitle %}
    <div class="sn-hero-overlay sn-hero-overlay-{{ content_align }}">
      {% if kicker %}
        <span class="sn-hero-overlay-kicker">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>
          {{ kicker }}
        </span>
      {% endif %}
      {% if title %}<h1 class="sn-hero-overlay-title">{{ title }}</h1>{% endif %}
      {% if subtitle %}<p class="sn-hero-overlay-subtitle">{{ subtitle }}</p>{% endif %}
    </div>
  {% endif %}
</div>

{% schema %}
{
  "name": "t:names.hero-slide",
  "icon": "ImageIcon",
  "settings": [
    {
      "type": "setting",
      "setting_type": "image_picker",
      "id": "image",
      "label": "t:settings.image"
    },
    {
      "type": "setting",
      "setting_type": "image_picker",
      "id": "mobile_image",
      "label": "t:settings.mobile_image"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "link",
      "label": "t:settings.link",
      "default": "/catalog"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "alt",
      "label": "t:settings.alt",
      "default": "Destaque da loja"
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "festive",
      "label": "t:settings.festive",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "kicker",
      "label": "t:settings.kicker",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "t:settings.title",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "subtitle",
      "label": "t:settings.subtitle",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "select",
      "id": "content_align",
      "label": "t:settings.content_align",
      "options": [
        { "value": "left", "label": "t:options.left" },
        { "value": "center", "label": "t:options.center" },
        { "value": "right", "label": "t:options.right" }
      ],
      "default": "left"
    }
  ]
}
{% endschema %}
