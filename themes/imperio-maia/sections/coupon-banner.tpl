{% set s = section.settings %}
{% set code = s.code | default('PRIMEIRA10') %}
<section class="sn-coupon-band" aria-label="Cupom de boas-vindas">
  <div class="sn-coupon-band-glow" aria-hidden="true"></div>
  <div class="sn-container sn-coupon-band-inner">
    <div class="sn-coupon-band-copy">
      <span class="sn-coupon-band-eyebrow">{{ s.eyebrow | default('Cupom de boas-vindas') }}</span>
      <h2 class="sn-coupon-band-title">{{ s.title | default('Sua primeira compra merece 10% OFF') }}</h2>
      <p class="sn-coupon-band-text">{{ s.text | default('Use o cupom no carrinho e ganhe 10% em qualquer peça. Frete grátis acima de R$ 199.') }}</p>
    </div>

    <div class="sn-coupon-ticket">
      <span class="sn-coupon-ticket-label">CUPOM</span>
      <strong class="sn-coupon-ticket-code" data-coupon-code>{{ code }}</strong>
      <span class="sn-coupon-ticket-valid">{{ s.validity | default('Válido para a primeira compra') }}</span>
      <div class="sn-coupon-ticket-actions">
        <button type="button" class="sn-btn sn-coupon-ticket-copy" data-coupon-copy data-code="{{ code }}">Copiar código</button>
        <a class="sn-btn sn-btn--primary" href="{{ store.cart_url }}" data-coupon-use data-code="{{ code }}" data-cart-url="{{ store.cart_url }}">{{ s.cta_label | default('Usar no meu pedido') }}</a>
      </div>
    </div>
  </div>
  {% if s.footnote %}<p class="sn-coupon-band-foot">{{ s.footnote }}</p>{% endif %}
</section>

{% schema %}
{
  "name": "Cupom de boas-vindas",
  "icon": "SparklesIcon",
  "wrapper": "section",
  "class": "section section-coupon-band",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Cupom de boas-vindas" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Sua primeira compra merece 10% OFF" },
    { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Use o cupom no carrinho e ganhe 10% em qualquer peça. Frete grátis acima de R$ 199." },
    { "type": "setting", "setting_type": "text", "id": "code", "label": "Código do cupom", "default": "PRIMEIRA10" },
    { "type": "setting", "setting_type": "text", "id": "validity", "label": "Validade", "default": "Válido para a primeira compra" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do botão", "default": "Usar no meu pedido" },
    { "type": "setting", "setting_type": "text", "id": "footnote", "label": "Rodapé (opcional)", "default": "Cupom não cumulativo com outras promoções." }
  ]
}
{% endschema %}
