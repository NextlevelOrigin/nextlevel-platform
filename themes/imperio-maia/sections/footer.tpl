{% set s = section.settings %}
{% set brand = s.brand_name | default(store.name) %}
{% set since = s.since_year | default('2020') %}
<footer class="site-footer footer sn-footer {% if s.section_width == 'full' %}footer-full{% else %}footer-boxed{% endif %}">
  <div class="sn-container sn-footer-grid">
    <div class="sn-footer-brand">
      {% if store.logo %}
        <img src="{{ store.logo }}" alt="{{ brand }}" width="200" height="88">
      {% else %}
        <strong class="sn-footer-brand-name">{{ brand }}</strong>
      {% endif %}
      <p>{{ s.about | default('Semi joias com brilho de joia: colares, brincos, anéis e pulseiras para todo o Brasil.') }}</p>
      <span class="sn-footer-since"><i aria-hidden="true"></i>Desde {{ since }} no mercado</span>
      {% if s.cnpj %}<span class="sn-footer-cnpj">CNPJ {{ s.cnpj }}</span>{% endif %}
      <div class="sn-pay" aria-label="Formas de pagamento">
        <span>Pix</span><span>Visa</span><span>Master</span><span>Elo</span><span>Boleto</span>
      </div>
    </div>

    <div class="sn-footer-col">
      <h4>Institucional</h4>
      <a href="{{ store.url }}#nossa-empresa">Nossa empresa</a>
      <a href="{{ store.url }}/catalog">Nossa loja</a>
      <a href="{{ store.url }}#localizacao">Onde estamos</a>
      {% if store.email %}<a href="mailto:{{ store.email }}">Fale com a gente</a>{% endif %}
    </div>

    <div class="sn-footer-col">
      <h4>Ajuda</h4>
      <span>Prazos e entregas</span>
      <span>Trocas e devoluções</span>
      <span>Formas de pagamento</span>
      <span>Compra segura</span>
    </div>

    <div class="sn-footer-col">
      <h4>Atendimento</h4>
      {% if store.whatsapp_url %}
        <a href="{{ store.whatsapp_url }}" target="_blank" rel="noopener">WhatsApp</a>
      {% endif %}
      {% if store.email %}
        <a href="mailto:{{ store.email }}">{{ store.email }}</a>
      {% endif %}
      {% if store.instagram %}
        <a href="{{ store.instagram }}" target="_blank" rel="noopener">Instagram</a>
      {% endif %}
      {% if store.address %}
        <span>{{ store.address }}</span>
      {% endif %}
      <span>{{ s.hours | default('Segunda a sexta, 8h às 16h') }}</span>
    </div>
  </div>

  <div class="sn-container sn-footer-bottom">
    <span>© {{ brand }} — Todos os direitos reservados.</span>
    <span>{{ s.holiday_message | default('Boas Festas') }} · Desde {{ since }}</span>
  </div>
</footer>

{% schema %}
{
  "name": "Rodapé",
  "icon": "FooterIcon",
  "wrapper": "footer",
  "class": "section section-footer",
  "settings": [
    {
      "type": "setting",
      "setting_type": "select",
      "id": "section_width",
      "label": "Largura",
      "options": [
        {
          "value": "boxed",
          "label": "Caixa"
        },
        {
          "value": "full",
          "label": "Total"
        }
      ],
      "default": "boxed"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "brand_name",
      "label": "Nome da marca",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "textarea",
      "id": "about",
      "label": "Sobre a loja",
      "default": "Semi joias com brilho de joia: colares, brincos, anéis e pulseiras para todo o Brasil."
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "since_year",
      "label": "Ano de fundação",
      "default": "2020"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cnpj",
      "label": "CNPJ (opcional)",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "holiday_message",
      "label": "Mensagem sazonal",
      "default": "Boas Festas"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "hours",
      "label": "Horário de atendimento",
      "default": "Segunda a sexta, 8h às 16h"
    }
  ]
}
{% endschema %}
