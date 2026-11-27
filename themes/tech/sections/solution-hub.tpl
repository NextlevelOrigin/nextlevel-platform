{% set s = section.settings %}
<section class="sn-section sn-hub" id="solucoes">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Navegue') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Central de soluções') }}</h2>
        <p class="sn-sec-sub">{{ s.subtitle | default('Tudo para abastecer sua loja em um só lugar.') }}</p>
      </div>
    </header>

    <div class="sn-hub-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <a
          class="sn-hub-card sn-hub-card--{{ b.tone | default('light') }}{% if b.size == 'large' %} sn-hub-card--large{% endif %}"
          href="{% if b.anchor %}{{ b.link | default('#') }}{% else %}{{ store.url }}{{ b.link | default('/catalog') }}{% endif %}"
          {{ block | block_attributes }}
        >
          <span class="sn-hub-glow" aria-hidden="true"></span>
          <span class="sn-hub-icon" aria-hidden="true">
            {% if b.icon == 'bolt' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
            {% elseif b.icon == 'phone' %}
              <svg viewBox="0 0 24 24" fill="none"><rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            {% elseif b.icon == 'headphones' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="4" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="17" y="13" width="4" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/></svg>
            {% elseif b.icon == 'tag' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M3 12V4h8l9 9-9 9-8-8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>
            {% elseif b.icon == 'truck' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M3 7h11v9H3zM14 10h3.5l3 3V16H14z" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/></svg>
            {% elseif b.icon == 'sparkle' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            {% else %}
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/></svg>
            {% endif %}
          </span>
          <span class="sn-hub-kicker">{{ b.kicker }}</span>
          <strong class="sn-hub-title">{{ b.title }}</strong>
          <span class="sn-hub-text">{{ b.text }}</span>
          <span class="sn-hub-arrow" aria-hidden="true">→</span>
        </a>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Central de soluções",
  "icon": "GridIcon",
  "wrapper": "section",
  "class": "section section-hub",
  "blocks": [
    { "type": "solution" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Navegue" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Central de soluções" },
    { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "Tudo para abastecer sua loja em um só lugar." }
  ]
}
{% endschema %}
