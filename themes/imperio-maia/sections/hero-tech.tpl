{% set s = section.settings %}
{% set words_raw = s.rotate_words | default('colares,brincos,anéis,pulseiras') %}
{% set words = words_raw | split(',') %}
{% set first_word = words[0] | default('colares') %}
<section
  class="sn-hero2"
  data-hero-tech
  data-hero-words="{{ words_raw }}"
  aria-label="Destaques da loja"
>
  <div class="sn-hero2-bg" aria-hidden="true"></div>

  <div class="sn-container sn-hero2-grid">
    <div class="sn-hero2-copy">
      <span class="sn-hero2-status">
        <i aria-hidden="true"></i>
        {{ s.eyebrow | default('Semi joias desde 2020') }}
        <span class="sn-hero2-clock">Agora · <b data-hero-clock>--:--</b></span>
      </span>

      <h1 class="sn-hero2-title">
        {{ s.title_prefix | default('Brilhe todos os dias') }}<br>
        com <span class="sn-hero2-word" data-hero-word>{{ first_word }}</span><span class="sn-hero2-caret" aria-hidden="true"></span><br>
        {{ s.title_suffix | default('e encante.') }}
      </h1>

      <p class="sn-hero2-sub">{{ s.subtitle | default('Semi joias com brilho de joia: colares, brincos, anéis e pulseiras com banho de ouro e prata. Envio para todo o Brasil.') }}</p>

      <form class="sn-hero2-search" action="{{ store.url }}/catalog" method="get" role="search">
        <label class="sn-visually-hidden" for="hero-search">Buscar semi joias</label>
        <input id="hero-search" type="search" name="q" placeholder="{{ s.search_placeholder | default('Qual semi joia você procura?') }}" autocomplete="off">
        <button type="submit">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          <span>Buscar</span>
        </button>
      </form>

      {% if section.blocks | length > 0 %}
        <div class="sn-hero2-chips">
          {% for block in section.blocks %}
            {% set b = block.settings %}
            <a
              class="sn-hero2-chip{% if b.hot %} is-hot{% else %} sn-hero2-chip--green{% endif %}"
              href="{% if b.anchor %}{{ b.link | default('#') }}{% else %}{{ store.url }}{{ b.link | default('/catalog') }}{% endif %}"
              {{ block | block_attributes }}
            >
              {% if b.hot %}<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>{% endif %}
              {{ b.label }}
            </a>
          {% endfor %}
        </div>
      {% endif %}

      <div class="sn-hero2-actions">
        <a class="sn-hero2-btn sn-btn--secondary" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Explorar coleção') }}</a>
        <a class="sn-hero2-btn sn-hero2-btn--ghost" href="{{ store.url }}/catalog">{{ s.secondary_label | default('Ver categorias') }}</a>
      </div>

      <div class="sn-hero2-stats">
        <span><i aria-hidden="true"></i>{{ s.stat_1 | default('Banho de ouro e prata') }}</span>
        <span><i aria-hidden="true"></i>{{ s.stat_2 | default('Envio nacional') }}</span>
        <span><i aria-hidden="true"></i>{{ s.stat_3 | default('Troca em 7 dias') }}</span>
        <span><i aria-hidden="true"></i>{{ s.stat_4 | default('Atendimento humano') }}</span>
      </div>
    </div>

    <div class="sn-hero2-stage" data-hero-stage aria-hidden="true">
      <div class="sn-hero2-stage-inner">
        <span class="sn-hero2-orbit"></span>

        <div class="sn-device">
          <div class="sn-device-screen">
            <div class="sn-device-top">
              <span class="sn-device-dot"></span>
              <strong>{{ store.name | upper }}</strong>
              <span class="sn-device-bag"></span>
            </div>
            <div class="sn-device-search">Buscar semi joias</div>
            <div class="sn-device-hero">
              <span class="sn-device-badge">MAIA</span>
              <span class="sn-device-thumb"></span>
              <div class="sn-device-info">
                <strong>Colar Lua em Prata 925</strong>
                <small>Semi joias</small>
                <b>R$ 129,90</b>
                <span class="sn-device-cta">Adicionar</span>
              </div>
            </div>
            <div class="sn-device-row"><span></span><span></span></div>
            <div class="sn-device-nav"><i></i><i></i><i></i><i></i></div>
          </div>
        </div>

        <div class="sn-float sn-float--order">
          <span class="sn-float-icon sn-float-icon--green">
            <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <div><strong>Pedido confirmado</strong><small>Enviado para todo o Brasil</small></div>
        </div>

        <div class="sn-float sn-float--stock">
          <span class="sn-float-icon sn-float-icon--cyan">
            <svg viewBox="0 0 24 24" fill="none"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
          </span>
          <div><strong>Novo lote</strong><small>Semi joias</small></div>
        </div>

        <div class="sn-float sn-float--years">
          <strong>6</strong>
          <small>anos de<br>encanto</small>
        </div>

        <div class="sn-float sn-float--invoice">
          <span class="sn-float-icon sn-float-icon--blue">
            <svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </span>
          <div><strong>Troca fácil</strong><small>Em até 7 dias</small></div>
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Hero semi joias",
  "icon": "SparklesIcon",
  "wrapper": "section",
  "class": "section section-hero-tech",
  "blocks": [
    { "type": "hero-chip" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Semi joias desde 2020" },
    { "type": "setting", "setting_type": "text", "id": "title_prefix", "label": "Título (antes)", "default": "Brilhe todos os dias" },
    { "type": "setting", "setting_type": "text", "id": "rotate_words", "label": "Palavras rotativas", "default": "colares,brincos,anéis,pulseiras" },
    { "type": "setting", "setting_type": "text", "id": "title_suffix", "label": "Título (depois)", "default": "e encante." },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Subtítulo", "default": "Semi joias com brilho de joia: colares, brincos, anéis e pulseiras com banho de ouro e prata. Envio para todo o Brasil." },
    { "type": "setting", "setting_type": "text", "id": "search_placeholder", "label": "Placeholder da busca", "default": "Qual semi joia você procura?" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Botão principal", "default": "Explorar coleção" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link principal", "default": "/catalog" },
    { "type": "setting", "setting_type": "text", "id": "secondary_label", "label": "Botão secundário", "default": "Ver categorias" },
    { "type": "setting", "setting_type": "text", "id": "stat_1", "label": "Selo 1", "default": "Banho de ouro e prata" },
    { "type": "setting", "setting_type": "text", "id": "stat_2", "label": "Selo 2", "default": "Envio nacional" },
    { "type": "setting", "setting_type": "text", "id": "stat_3", "label": "Selo 3", "default": "Troca em 7 dias" },
    { "type": "setting", "setting_type": "text", "id": "stat_4", "label": "Selo 4", "default": "Atendimento humano" }
  ]
}
{% endschema %}
