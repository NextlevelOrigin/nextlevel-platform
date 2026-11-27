{% set s = section.settings %}
<section class="sn-gift" aria-label="Guia de presente">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Guia de presente') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Presente certo, sempre') }}</h2>
        <p class="sn-gift-sub">{{ s.subtitle | default('Escolha a ocasião e nós mostramos as peças que emocionam.') }}</p>
      </div>
    </header>

    <div class="sn-gift-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <a class="sn-gift-card{% if b.highlight %} is-highlight{% endif %}" href="{{ store.url }}{{ b.link | default('/catalog') }}"{% if b.image %} style="background-image:url('{{ b.image }}')"{% endif %} {{ block | block_attributes }}>
          {% if b.ribbon %}<span class="sn-gift-ribbon">{{ b.ribbon }}</span>{% endif %}
          <span class="sn-gift-glyph" aria-hidden="true">✦</span>
          <span class="sn-gift-kicker">{{ b.kicker }}</span>
          <h3>{{ b.title }}</h3>
          <p>{{ b.subtitle }}</p>
          <span class="sn-gift-range">{{ b.price_range }}</span>
          <span class="sn-gift-arrow" aria-hidden="true">→</span>
        </a>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Guia de presente",
  "icon": "GiftIcon",
  "wrapper": "section",
  "class": "section section-gift",
  "blocks": [
    {
      "type": "occasion",
      "name": "Ocasião",
      "settings": [
        { "type": "setting", "setting_type": "text", "id": "kicker", "label": "Rótulo", "default": "Aniversário" },
        { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Para comemorar" },
        { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "Presentes que marcam a data." },
        { "type": "setting", "setting_type": "text", "id": "price_range", "label": "Faixa de preço", "default": "R$ 39 – R$ 199" },
        { "type": "setting", "setting_type": "text", "id": "link", "label": "Link", "default": "/catalog" },
        { "type": "setting", "setting_type": "text", "id": "image", "label": "Imagem de fundo (URL)", "default": "" },
        { "type": "setting", "setting_type": "text", "id": "ribbon", "label": "Selo (canto)", "default": "" },
        { "type": "setting", "setting_type": "toggle", "id": "highlight", "label": "Destaque dourado", "default": false }
      ]
    }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Guia de presente" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Presente certo, sempre" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Texto", "default": "Escolha a ocasião e nós mostramos as peças que emocionam." }
  ]
}
{% endschema %}
