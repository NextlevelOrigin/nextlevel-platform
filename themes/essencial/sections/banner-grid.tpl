{% set s = section.settings %}
<section class="sn-section sn-banners">
  <div class="sn-container">
    {% if s.title %}
      <header class="sn-sec-head">
        <div>
          <span class="sn-eyebrow">{{ s.eyebrow | default('Navegue') }}</span>
          <h2 class="sn-sec-title">{{ s.title }}</h2>
        </div>
      </header>
    {% endif %}

    <div class="sn-banner-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        {% set image = b.image | settings_image_url('large') %}
        <a
          class="sn-banner sn-banner--{{ b.tone | default('light') }}{% if loop.index <= 2 %} sn-banner--large{% endif %}"
          href="{{ store.url }}{{ b.link | default('/catalog') }}"
          {{ block | block_attributes }}
        >
          {% if image %}
            <img src="{{ image }}" alt="{{ b.title }}" width="900" height="450" loading="lazy" decoding="async">
          {% else %}
            <span class="sn-banner-placeholder" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.4"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
              <small>Imagem no painel</small>
            </span>
          {% endif %}
          <span class="sn-banner-copy">
            {% if b.kicker %}<small class="sn-banner-kicker">{{ b.kicker }}</small>{% endif %}
            <strong>{{ b.title }}</strong>
            {% if b.subtitle %}<span>{{ b.subtitle }}</span>{% endif %}
            <span class="sn-banner-arrow" aria-hidden="true">→</span>
          </span>
        </a>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Grade de banners",
  "icon": "ImageIcon",
  "wrapper": "section",
  "class": "section section-banners",
  "blocks": [
    { "type": "banner" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Navegue" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título da seção", "default": "" }
  ]
}
{% endschema %}
