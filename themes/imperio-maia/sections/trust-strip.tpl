{% set s = section.settings %}
<section class="sn-trust" aria-label="{{ s.aria_label | default('Vantagens da loja') }}">
  <div class="sn-container">
    <div class="sn-trust-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <div class="sn-trust-item" {{ block | block_attributes }}>
          <span class="sn-trust-icon" aria-hidden="true">
            {% if b.icon == 'years' %}
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            {% elseif b.icon == 'seal' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.6"/></svg>
            {% elseif b.icon == 'exchange' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 8h13l-3-3M20 16H7l3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            {% elseif b.icon == 'truck' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M3 7h11v9H3zM14 10h3.5l3 3V16H14z" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/></svg>
            {% elseif b.icon == 'pix' %}
              <svg viewBox="0 0 24 24" fill="none"><path d="m12 3 4 4-4 4-4-4 4-4Zm0 10 4 4-4 4-4-4 4-4ZM3 12l4-4 4 4-4 4-4-4Zm10 0 4-4 4 4-4 4-4-4Z" stroke="currentColor" stroke-width="1.4"/></svg>
            {% else %}
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 13a8 8 0 0 1 16 0v3a3 3 0 0 1-3 3h-2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="3" y="12" width="4" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="17" y="12" width="4" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg>
            {% endif %}
          </span>
          <span class="sn-trust-copy">
            <strong>{{ b.title }}</strong>
            {% if b.text %}<small>{{ b.text }}</small>{% endif %}
          </span>
        </div>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Vantagens / confiança",
  "icon": "ShieldIcon",
  "wrapper": "section",
  "class": "section section-trust",
  "blocks": [
    { "type": "trust-item" }
  ],
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "aria_label",
      "label": "Rótulo de acessibilidade",
      "default": "Vantagens da loja"
    }
  ]
}
{% endschema %}
