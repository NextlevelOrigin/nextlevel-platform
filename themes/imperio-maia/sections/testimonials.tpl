{% set s = section.settings %}
<section class="sn-reviews" aria-label="Depoimentos de clientes">
  <div class="sn-container">
    <header class="sn-sec-head sn-reviews-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Quem compra, ama') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Histórias que brilham') }}</h2>
        <p class="sn-reviews-sub">{{ s.subtitle | default('Mais de 12 mil clientes já escolheram a Império Maia. Veja o que elas dizem.') }}</p>
      </div>
      <div class="sn-reviews-score">
        <strong>4,9</strong>
        <span class="sn-reviews-stars" aria-hidden="true">★★★★★</span>
        <small>média de avaliação</small>
      </div>
    </header>

    <div class="sn-reviews-grid">
      {% for block in section.blocks %}
        {% set b = block.settings %}
        <article class="sn-review" {{ block | block_attributes }}>
          <span class="sn-review-stars" aria-hidden="true">★★★★★</span>
          <p class="sn-review-text">“{{ b.text }}”</p>
          <footer class="sn-review-foot">
            <span class="sn-review-avatar" aria-hidden="true">✦</span>
            <span>
              <strong>{{ b.name | default('Cliente') }}</strong>
              <small>{{ b.city | default('Brasil') }}{% if b.product %} · {{ b.product }}{% endif %}</small>
            </span>
            <span class="sn-review-verified">Compra verificada</span>
          </footer>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Depoimentos",
  "icon": "StarIcon",
  "wrapper": "section",
  "class": "section section-reviews",
  "blocks": [
    {
      "type": "review",
      "name": "Depoimento",
      "settings": [
        { "type": "setting", "setting_type": "text", "id": "name", "label": "Nome", "default": "Ana Paula" },
        { "type": "setting", "setting_type": "text", "id": "city", "label": "Cidade", "default": "São Paulo - SP" },
        { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Depoimento", "default": "Pesquisa boa, peças lindas e que não escurecem. Já é minha terceira compra!" },
        { "type": "setting", "setting_type": "number", "id": "rating", "label": "Estrelas (1-5)", "default": 5 },
        { "type": "setting", "setting_type": "text", "id": "product", "label": "Produto (opcional)", "default": "Colar Redentor" }
      ]
    }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Quem compra, ama" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Histórias que brilham" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Texto", "default": "Mais de 12 mil clientes já escolheram a Império Maia. Veja o que elas dizem." }
  ]
}
{% endschema %}
