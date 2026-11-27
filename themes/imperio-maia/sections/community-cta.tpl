{% set s = section.settings %}
{% set seller = s.seller_url | default(store.whatsapp_url) %}
<section class="sn-section sn-community">
  <div class="sn-container sn-community-grid">
    <div class="sn-community-card sn-community-card--green">
      <span class="sn-community-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.4-.3Z"/></svg>
      </span>
      <div class="sn-community-copy">
        <strong>{{ s.group_title | default('Receba as ofertas todos os dias') }}</strong>
        <small>{{ s.group_text | default('Entre no grupo de ofertas e receba as novidades primeiro.') }}</small>
      </div>
      {% if s.group_url %}
        <a class="sn-community-btn sn-community-btn--green" href="{{ s.group_url }}" target="_blank" rel="noopener">Entrar no grupo</a>
      {% else %}
        <span class="sn-community-btn is-disabled">Link no painel</span>
      {% endif %}
    </div>

    <div class="sn-community-card sn-community-card--blue">
      <span class="sn-community-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 11h8M8 15h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      </span>
      <div class="sn-community-copy">
        <strong>{{ s.seller_title | default('Fale com um vendedor') }}</strong>
        <small>{{ s.seller_text | default('Atendimento humano para tirar dúvidas e fechar sua compra.') }}</small>
      </div>
      {% if seller %}
        <a class="sn-community-btn sn-community-btn--blue" href="{{ seller }}?text=Ol%C3%A1%21%20Quero%20falar%20com%20um%20vendedor." target="_blank" rel="noopener">Chamar no WhatsApp</a>
      {% else %}
        <span class="sn-community-btn is-disabled">Link no painel</span>
      {% endif %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Canais de atendimento",
  "icon": "ChatIcon",
  "wrapper": "section",
  "class": "section section-community",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "group_title", "label": "Título do grupo", "default": "Receba as ofertas todos os dias" },
    { "type": "setting", "setting_type": "text", "id": "group_text", "label": "Texto do grupo", "default": "Entre no grupo de ofertas e receba as novidades primeiro." },
    { "type": "setting", "setting_type": "text", "id": "group_url", "label": "Link do grupo", "default": "" },
    { "type": "setting", "setting_type": "text", "id": "seller_title", "label": "Título do vendedor", "default": "Fale com um vendedor" },
    { "type": "setting", "setting_type": "text", "id": "seller_text", "label": "Texto do vendedor", "default": "Atendimento humano para tirar dúvidas e fechar sua compra." },
    { "type": "setting", "setting_type": "text", "id": "seller_url", "label": "Link do vendedor", "default": "" }
  ]
}
{% endschema %}
