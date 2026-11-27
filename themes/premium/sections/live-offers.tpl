{% set s = section.settings %}
<section class="sn-live" data-live-offers aria-label="{{ s.aria_label | default('Plantão de ofertas') }}">
  <div class="sn-container sn-live-inner">
    <span class="sn-live-badge">
      <i aria-hidden="true"></i>
      {{ s.badge | default('PLANTÃO AO VIVO') }}
    </span>
    <div class="sn-live-rotator" data-live-rotator aria-live="polite">
      {% for block in section.blocks %}
        <span class="sn-live-item{% if loop.first %} is-active{% endif %}" data-live-item aria-hidden="{% if loop.first %}false{% else %}true{% endif %}">{{ block.settings.text }}</span>
      {% endfor %}
    </div>
    <span class="sn-live-updated" data-live-updated>Atualizado agora</span>
    <a class="sn-live-cta" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Ver ofertas') }}</a>
  </div>

  {% if s.show_social_proof %}
    <script type="application/json" data-social-proof-data>
      [
        {"name":"Ana","city":"Campinas","product":"Colar Lua em Prata 925","minutes":2},
        {"name":"Carlos","city":"São Paulo","product":"Brinco Argola Dourada","minutes":4},
        {"name":"Juliana","city":"Belo Horizonte","product":"Anel Solitário Zircônia","minutes":7},
        {"name":"Rafael","city":"Curitiba","product":"Aliança de Ouro 18k","minutes":9}
      ]
    </script>
  {% endif %}
</section>

{% schema %}
{
  "name": "Plantão ao vivo",
  "icon": "FlashIcon",
  "wrapper": "section",
  "class": "section section-live",
  "blocks": [
    { "type": "live-message" }
  ],
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "badge",
      "label": "Selo",
      "default": "PLANTÃO AO VIVO"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_label",
      "label": "Texto do botão",
      "default": "Ver ofertas"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_link",
      "label": "Link do botão",
      "default": "/catalog"
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_social_proof",
      "label": "Mostrar prova social (exemplo na prévia)",
      "default": false
    }
  ]
}
{% endschema %}
