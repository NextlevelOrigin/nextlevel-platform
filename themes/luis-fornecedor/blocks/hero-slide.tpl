{% set s = block.settings %}
<div class="lf-hero-slide-config" data-slide-id="{{ block.id }}" {{ block | block_attributes }}>
  {% if s.title %}<span>{{ s.title }}</span>{% endif %}
</div>

{% schema %}
{
  "name": "t:names.hero-slide",
  "icon": "ImageIcon",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "badge",
      "label": "Selo",
      "default": "Campanha de Fim de Ano • Loja L2099 (Brás)"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "t:settings.title",
      "default": "Boas festas com Luis fornecedor"
    },
    {
      "type": "setting",
      "setting_type": "textarea",
      "id": "subtitle",
      "label": "t:settings.subtitle",
      "default": "Luis e Andreza desejam excelentes vendas e um fim de ano próspero."
    },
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
      "id": "cta_text",
      "label": "Texto do botão",
      "default": "Ver Árabes, Cremes & Bodysplash"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_href",
      "label": "Link do botão",
      "default": "#dept-arabes"
    }
  ]
}
{% endschema %}
