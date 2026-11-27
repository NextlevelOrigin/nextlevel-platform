{% set s = section.settings %}
<section class="sn-section sn-seals">
  <div class="sn-container">
    <div class="sn-seals-bar">
      <span class="sn-seals-title">{{ s.title | default('Segurança e credibilidade') }}</span>
      <div class="sn-seals-list">
        {% for block in section.blocks %}
          {% set b = block.settings %}
          {% set image = b.image | settings_image_url('large') %}
          {% if image %}
            <a class="sn-seal sn-seal--image" href="{{ b.link | default('#') }}" target="_blank" rel="noopener">
              <img src="{{ image }}" alt="{{ b.label }}" loading="lazy">
            </a>
          {% else %}
            <span class="sn-seal">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.6"/></svg>
              {{ b.label }}
            </span>
          {% endif %}
        {% endfor %}
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Selos de segurança",
  "icon": "ShieldIcon",
  "wrapper": "section",
  "class": "section section-seals",
  "blocks": [
    { "type": "seal" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Segurança e credibilidade" }
  ]
}
{% endschema %}
