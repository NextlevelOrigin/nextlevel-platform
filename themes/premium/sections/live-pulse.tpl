{% set s = section.settings %}
<section
  class="sn-liveband"
  data-live-pulse
  data-base-viewers="{{ s.viewers | default(128) }}"
  data-base-buying="{{ s.buying | default(37) }}"
  aria-label="Movimento da loja agora"
>
  <span class="sn-liveband-glow" aria-hidden="true"></span>
  <div class="sn-container sn-liveband-inner">
    <div class="sn-liveband-status">
      <span class="sn-live-dot" aria-hidden="true"></span>
      <span><b data-live-viewers>{{ s.viewers | default(128) }}</b> pessoas na loja agora</span>
    </div>
    <span class="sn-liveband-divider" aria-hidden="true"></span>
    <div class="sn-liveband-buying">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
      <span><b data-live-buying>{{ s.buying | default(37) }}</b> comprando neste momento</span>
    </div>
    <span class="sn-liveband-divider" aria-hidden="true"></span>
    <div class="sn-liveband-clients">
      <span class="sn-cart-avatars" aria-hidden="true"><i>A</i><i>M</i><i>J</i><i>+</i></span>
      <span><b>{{ s.clients | default('19.130') }}</b> clientes atendidos</span>
    </div>
    <a class="sn-liveband-cta" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Aproveitar agora') }}</a>
  </div>
</section>

{% schema %}
{
  "name": "Movimento ao vivo",
  "icon": "ActivityIcon",
  "wrapper": "section",
  "class": "section section-liveband",
  "settings": [
    { "type": "setting", "setting_type": "number", "id": "viewers", "label": "Pessoas na loja (base)", "default": 128 },
    { "type": "setting", "setting_type": "number", "id": "buying", "label": "Comprando agora (base)", "default": 37 },
    { "type": "setting", "setting_type": "text", "id": "clients", "label": "Clientes atendidos", "default": "19.130" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Texto do botão", "default": "Aproveitar agora" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link do botão", "default": "/catalog" }
  ]
}
{% endschema %}
