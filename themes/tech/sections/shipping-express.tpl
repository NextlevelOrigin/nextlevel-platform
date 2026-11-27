{% set s = section.settings %}
{% set whatsapp = s.whatsapp_url | default(store.whatsapp_url) %}
<section class="sn-section sn-ship" id="envio">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Despacho Express') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Nossas formas de envio') }}</h2>
        <p class="sn-sec-sub">{{ s.subtitle | default('PAC, SEDEX, Jadlog e ônibus de excursão. Consulte o CEP e escolha o melhor caminho.') }}</p>
      </div>
      <span class="sn-ship-badge"><i aria-hidden="true"></i>Envio para todo o Brasil</span>
    </header>

    <div class="sn-ship-panel">
      <form class="sn-ship-cep" data-ship-form data-whatsapp="{{ whatsapp | default('') }}">
        <span class="sn-ship-cep-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.6"/></svg>
        </span>
        <div class="sn-ship-cep-copy">
          <strong>{{ s.cep_title | default('Calcule seu frete') }}</strong>
          <small>{{ s.cep_text | default('Informe o CEP para consultar PAC, SEDEX e Jadlog.') }}</small>
        </div>
        <label class="sn-visually-hidden" for="ship-cep">CEP</label>
        <input id="ship-cep" data-ship-cep inputmode="numeric" autocomplete="postal-code" maxlength="9" placeholder="{{ s.cep_placeholder | default('00000-000') }}">
        <button type="submit">{{ s.button_label | default('Consultar') }}</button>
        <p class="sn-ship-msg" data-ship-msg hidden></p>
      </form>

      <div class="sn-ship-grid">
        {% for block in section.blocks %}
          {% set b = block.settings %}
          <article class="sn-ship-card sn-ship-card--{{ b.tone | default('light') }}{% if b.highlight %} is-highlight{% endif %}" {{ block | block_attributes }}>
            <span class="sn-ship-card-icon" aria-hidden="true">
              {% if b.icon == 'box' %}
                <svg viewBox="0 0 24 24" fill="none"><path d="M3 8l9-5 9 5v8l-9 5-9-5V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 8l9 5 9-5M12 13v8" stroke="currentColor" stroke-width="1.5"/></svg>
              {% elseif b.icon == 'plane' %}
                <svg viewBox="0 0 24 24" fill="none"><path d="m3 13 18-7-7 18-3-8-8-3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              {% elseif b.icon == 'bus' %}
                <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="15" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M4 11h16M8 18v2M16 18v2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="14.5" r="1" fill="currentColor"/><circle cx="15.5" cy="14.5" r="1" fill="currentColor"/></svg>
              {% else %}
                <svg viewBox="0 0 24 24" fill="none"><path d="M3 7h11v9H3zM14 10h3.5l3 3V16H14z" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/></svg>
              {% endif %}
            </span>
            {% if b.tag %}<span class="sn-ship-tag">{{ b.tag }}</span>{% endif %}
            <strong class="sn-ship-name">{{ b.name }}</strong>
            <span class="sn-ship-desc">{{ b.description }}</span>
            <b class="sn-ship-price">{{ b.price_note }}</b>
          </article>
        {% endfor %}
      </div>

      <p class="sn-ship-note">{{ s.note | default('Valores de PAC, SEDEX e Jadlog mediante consulta de CEP. Ônibus de excursão com preço fixo de R$ 50,00 e saídas programadas.') }}</p>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Despacho Express",
  "icon": "TruckIcon",
  "wrapper": "section",
  "class": "section section-shipping",
  "blocks": [
    { "type": "shipping-option" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Despacho Express" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Nossas formas de envio" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Subtítulo", "default": "PAC, SEDEX, Jadlog e ônibus de excursão. Consulte o CEP e escolha o melhor caminho." },
    { "type": "setting", "setting_type": "text", "id": "cep_title", "label": "Título do CEP", "default": "Calcule seu frete" },
    { "type": "setting", "setting_type": "text", "id": "cep_text", "label": "Texto do CEP", "default": "Informe o CEP para consultar PAC, SEDEX e Jadlog." },
    { "type": "setting", "setting_type": "text", "id": "cep_placeholder", "label": "Placeholder do CEP", "default": "00000-000" },
    { "type": "setting", "setting_type": "text", "id": "button_label", "label": "Botão", "default": "Consultar" },
    { "type": "setting", "setting_type": "text", "id": "whatsapp_url", "label": "WhatsApp para consulta (opcional)", "default": "" },
    { "type": "setting", "setting_type": "textarea", "id": "note", "label": "Observação", "default": "Valores de PAC, SEDEX e Jadlog mediante consulta de CEP. Ônibus de excursão com preço fixo de R$ 50,00 e saídas programadas." }
  ]
}
{% endschema %}
