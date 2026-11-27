{% set s = section.settings %}
<section class="sn-section sn-apple" id="iphone">
  <div class="sn-container">
    <div class="sn-apple-card">
      <div class="sn-apple-media">
        <span class="sn-apple-badge">Venda assistida</span>
        <span class="sn-apple-device" aria-hidden="true">
          <svg viewBox="0 0 120 220" fill="none"><rect x="8" y="6" width="104" height="208" rx="22" stroke="currentColor" stroke-width="2"/><rect x="16" y="18" width="88" height="184" rx="14" stroke="currentColor" stroke-width="1.4" opacity=".55"/><circle cx="60" cy="27" r="3" fill="currentColor" opacity=".7"/><path d="M34 70h52M34 86h38M34 102h46" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".5"/></svg>
        </span>
        <span class="sn-apple-media-label">Imagem do iPhone no painel</span>
      </div>

      <div class="sn-apple-copy">
        <span class="sn-eyebrow">{{ s.eyebrow | default('iPhone com atendimento humano') }}</span>
        <h2 class="sn-apple-title">{{ s.title | default('Compre seu iPhone com quem entende') }}</h2>
        <p class="sn-apple-text">{{ s.text | default('Atendimento por videochamada, envio pelos Correios para todo o Brasil e retirada na loja mediante agendamento.') }}</p>

        <ul class="sn-apple-steps">
          <li><b>1</b><span>Chame um vendedor no WhatsApp</span></li>
          <li><b>2</b><span>Faça a videochamada e tire suas dúvidas</span></li>
          <li><b>3</b><span>Receba em casa ou retire na loja</span></li>
        </ul>

        <div class="sn-apple-notes">
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h3.5l3 3V16H14z" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="18" r="1.6" stroke="currentColor" stroke-width="1.5"/></svg>Envio pelos Correios para todo o Brasil</span>
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11" stroke="currentColor" stroke-width="1.5"/><path d="M9 20v-6h6v6" stroke="currentColor" stroke-width="1.5"/></svg>Retirada na loja mediante agendamento</span>
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="m16 10 5-2v8l-5-2z" stroke="currentColor" stroke-width="1.5"/></svg>Atendimento por videochamada</span>
        </div>

        <div class="sn-sellers">
          {% for block in section.blocks %}
            {% set b = block.settings %}
            <div class="sn-seller" {{ block | block_attributes }}>
              <span class="sn-seller-avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="3.5" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 20c.6-3.4 3.7-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.6"/></svg>
              </span>
              <span class="sn-seller-info">
                <strong>{{ b.name | default('Vendedor') }}</strong>
                <small>{{ b.role | default('Especialista iPhone') }}</small>
              </span>
              {% if b.phone %}
                <a class="sn-seller-btn" href="https://wa.me/{{ b.phone }}?text=Ol%C3%A1%21%20Quero%20atendimento%20por%20videochamada%20para%20comprar%20um%20iPhone." target="_blank" rel="noopener">
                  Chamar no WhatsApp
                </a>
              {% else %}
                <span class="sn-seller-btn is-disabled">Número no painel</span>
              {% endif %}
            </div>
          {% endfor %}
        </div>

        <p class="sn-apple-footnote">{{ s.footnote | default('Não vendemos aparelhos pelo site. O atendimento e a compra do iPhone são feitos pelo WhatsApp.') }}</p>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "iPhone via WhatsApp",
  "icon": "PhoneIcon",
  "wrapper": "section",
  "class": "section section-apple",
  "blocks": [
    { "type": "seller" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "iPhone com atendimento humano" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Compre seu iPhone com quem entende" },
    { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Atendimento por videochamada, envio pelos Correios para todo o Brasil e retirada na loja mediante agendamento." },
    { "type": "setting", "setting_type": "textarea", "id": "footnote", "label": "Observação", "default": "Não vendemos aparelhos pelo site. O atendimento e a compra do iPhone são feitos pelo WhatsApp." }
  ]
}
{% endschema %}
