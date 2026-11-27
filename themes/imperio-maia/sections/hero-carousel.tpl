{% set s = section.settings %}
{% set autoplay = s.autoplay | default(true) %}
{% set seconds = s.autoplay_seconds | default(7) %}
{% set slide_count = section.blocks | length %}

<section
  class="sn-hero"
  data-hero-carousel
  data-autoplay="{% if autoplay %}true{% else %}false{% endif %}"
  data-interval-seconds="{{ seconds }}"
  aria-roledescription="carrossel"
  aria-label="Destaques da loja"
>
  <div class="sn-hero-track">
    {% if slide_count == 0 %}
      <div class="sn-slide sn-slide-empty is-active" aria-hidden="false"></div>
    {% else %}
      {% for block in section.blocks %}
        {% include 'blocks/' ~ block.type ~ '.tpl' with { block: block, is_first: loop.first, index: loop.index0 } %}
      {% endfor %}
    {% endif %}
  </div>

  {% if slide_count > 1 %}
    <button class="sn-hero-arrow sn-hero-prev" type="button" data-carousel-prev aria-label="Slide anterior">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14.5 5-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
    </button>
    <button class="sn-hero-arrow sn-hero-next" type="button" data-carousel-next aria-label="Próximo slide">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9.5 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
    </button>

    <div class="sn-hero-dots" role="tablist" aria-label="Slides do carrossel">
      {% for block in section.blocks %}
        <button
          class="sn-dot {% if loop.first %}is-active{% endif %}"
          type="button"
          role="tab"
          data-carousel-dot="{{ loop.index0 }}"
          aria-selected="{% if loop.first %}true{% else %}false{% endif %}"
          aria-label="Slide {{ loop.index }}"
        ></button>
      {% endfor %}
    </div>
  {% endif %}
</section>

{% schema %}
{
  "name": "t:names.hero-carousel",
  "icon": "HeroIcon",
  "wrapper": "section",
  "class": "section section-hero-carousel",
  "blocks": [
    { "type": "hero-slide" }
  ],
  "settings": [
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "autoplay",
      "label": "t:settings.autoplay",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "range",
      "id": "autoplay_seconds",
      "label": "t:settings.autoplay_seconds",
      "min": 4,
      "max": 12,
      "step": 1,
      "unit": "s",
      "default": 7
    }
  ]
}
{% endschema %}
