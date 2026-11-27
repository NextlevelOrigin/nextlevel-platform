{% set s = section.settings %}
<section
  class="sn-hero3"
  data-hero3
  data-autoplay="{{ s.autoplay | default(true) }}"
  data-interval="{{ s.interval | default(9000) }}"
  aria-roledescription="carrossel"
  aria-label="Destaques da loja"
>
  <div class="sn-hero3-hud" aria-hidden="true">
    <span data-hero3-hud-index>01</span>
    <b data-hero3-hud-label>{{ section.blocks[0].settings.nav_label | default('Tecnologia') }}</b>
  </div>
  <div class="sn-hero3-track" data-hero3-track>
    {% for slide in section.blocks %}
      {% set st = slide.settings %}
      <article
        class="sn-hero3-slide sn-hero3-slide--{{ slide.type | replace('slide-', '') }}{% if loop.first %} is-active{% endif %}"
        data-hero3-slide
        data-index="{{ loop.index0 }}"
        data-hero3-label="{{ slide.settings.nav_label | default('Slide') }}"
        role="group"
        aria-roledescription="slide"
        aria-label="{{ loop.index }} de {{ section.blocks | length }}"
        {% if not loop.first %}aria-hidden="true" inert{% endif %}
      >
        {% if slide.type == 'slide-tech' %}
          {% set words_raw = st.rotate_words | default('tecnologia,perfumes,relógios,acessórios') %}
          {% set words = words_raw | split(',') %}
          {% set first_word = words[0] | default('tecnologia') %}
          <div class="sn-hero3-tech" data-hero-tech data-hero-words="{{ words_raw }}">
            <div class="sn-hero3-tech-bg" aria-hidden="true"></div>
            <div class="sn-container sn-hero2-grid">
              <div class="sn-hero2-copy">
                <span class="sn-hero2-status">
                  <i aria-hidden="true"></i>
                  {{ st.eyebrow | default('Atacado desde 2020') }}
                  <span class="sn-hero2-clock">Agora · <b data-hero-clock>--:--</b></span>
                </span>

                <h1 class="sn-hero2-title">
                  {{ st.title_prefix | default('Abasteça sua loja') }}<br>
                  com <span class="sn-hero2-word" data-hero-word>{{ first_word }}</span><span class="sn-hero2-caret" aria-hidden="true"></span><br>
                  {{ st.title_suffix | default('e venda mais.') }}
                </h1>

                <p class="sn-hero2-sub">{{ st.subtitle | default('Tecnologia, perfumes e relógios com procedência, nota fiscal e envio para todo o Brasil. Reponha seu estoque em minutos.') }}</p>

                <form class="sn-hero2-search" action="{{ store.url }}/catalog" method="get" role="search">
                  <label class="sn-visually-hidden" for="hero3-search">Buscar no atacado</label>
                  <input id="hero3-search" type="search" name="q" placeholder="{{ st.search_placeholder | default('O que você precisa repor hoje?') }}" autocomplete="off">
                  <button type="submit">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                    <span>Buscar</span>
                  </button>
                </form>

                {% if slide.blocks | length > 0 %}
                  <div class="sn-hero2-chips">
                    {% for chip in slide.blocks %}
                      {% set ch = chip.settings %}
                      <a
                        class="sn-hero2-chip{% if ch.hot %} is-hot{% endif %}"
                        href="{% if ch.anchor %}{{ ch.link | default('#') }}{% else %}{{ store.url }}{{ ch.link | default('/catalog') }}{% endif %}"
                      >
                        {% if ch.hot %}<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>{% endif %}
                        {{ ch.label }}
                      </a>
                    {% endfor %}
                  </div>
                {% endif %}

                <div class="sn-hero2-actions">
                  <a class="sn-hero2-btn" href="{{ store.url }}{{ st.cta_link | default('/catalog') }}">{{ st.cta_label | default('Explorar ofertas') }}</a>
                  <a class="sn-hero2-btn sn-hero2-btn--ghost" href="#atacado-express">{{ st.secondary_label | default('Repor estoque') }}</a>
                </div>

                <div class="sn-hero2-stats">
                  <span><i aria-hidden="true"></i>{{ st.stat_1 | default('6 anos de mercado') }}</span>
                  <span><i aria-hidden="true"></i>{{ st.stat_2 | default('Envio nacional') }}</span>
                  <span><i aria-hidden="true"></i>{{ st.stat_3 | default('Nota fiscal') }}</span>
                  <span><i aria-hidden="true"></i>{{ st.stat_4 | default('Atendimento humano') }}</span>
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
                      <div class="sn-device-search">Buscar no atacado</div>
                      <div class="sn-device-hero">
                        <span class="sn-device-badge">4.0</span>
                        <span class="sn-device-thumb"></span>
                        <div class="sn-device-info">
                          <strong>Fone Bluetooth</strong>
                          <small>Pronta entrega</small>
                          <b>R$ 129,90</b>
                          <span class="sn-device-cta">Adicionar</span>
                        </div>
                      </div>
                      <div class="sn-device-row"><span></span><span></span></div>
                      <div class="sn-device-nav"><i></i><i></i><i></i><i></i></div>
                    </div>
                  </div>
                  <div class="sn-float sn-float--order">
                    <span class="sn-float-icon sn-float-icon--green"><svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    <div><strong>Pedido confirmado</strong><small>Enviado para todo o Brasil</small></div>
                  </div>
                  <div class="sn-float sn-float--stock">
                    <span class="sn-float-icon sn-float-icon--cyan"><svg viewBox="0 0 24 24" fill="none"><path d="M13 2 5 13h5.5L11 22l8-12h-5.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
                    <div><strong>Estoque reposto</strong><small>Atacado Express</small></div>
                  </div>
                  <div class="sn-float sn-float--years"><strong>6</strong><small>anos de<br>mercado</small></div>
                  <div class="sn-float sn-float--invoice">
                    <span class="sn-float-icon sn-float-icon--blue"><svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
                    <div><strong>Nota fiscal</strong><small>Em todos os pedidos</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        {% elseif slide.type == 'slide-launch' %}
          <div class="sn-hero3-launch">
            <div class="sn-container sn-launch-grid">
              <div class="sn-launch-copy">
                <span class="sn-slide-kicker"><i aria-hidden="true"></i>{{ st.kicker | default('Lista de Fornecedor') }} {{ store.name }} 4.0</span>
                <div class="sn-launch-mark" aria-label="Lista de Fornecedor {{ store.name }} 4.0">
                  <span>LISTA</span>
                  <strong>FORNECEDOR {{ store.name | upper }}</strong>
                  <b>4.0</b>
                </div>
                <h2 class="sn-launch-title">Lançamento <em>{{ st.date | default('30.11') }}</em></h2>
                <p class="sn-launch-sub">{{ st.subtitle | default('Os maiores fornecedores do Circuito de Compras e dos principais shoppings da região, selecionados pela curadoria ' ~ store.name ~ '.') }}</p>

                <div class="sn-launch-timer" data-launch-target="{{ st.target_date | default('2026-11-30T09:00:00-03:00') }}" aria-label="Contagem para o lançamento">
                  <span><b data-launch-days>00</b><small>dias</small></span>
                  <span><b data-launch-hours>00</b><small>horas</small></span>
                  <span><b data-launch-minutes>00</b><small>min</small></span>
                  <span><b data-launch-seconds>00</b><small>seg</small></span>
                </div>

                <div class="sn-slide-actions">
                  <a class="sn-slide-btn" href="{{ st.cta_link | default('#newsletter') }}">{{ st.cta_label | default('Entrar na lista') }}</a>
                  <a class="sn-slide-btn sn-slide-btn--ghost" href="{{ store.url }}{{ st.secondary_link | default('/catalog') }}">{{ st.secondary_label | default('Ver catálogo') }}</a>
                </div>
              </div>

              <div class="sn-launch-visual">
                <div class="sn-launch-caption">
                  <span>Curadoria</span>
                  <b>{{ store.name | upper }}</b>
                  <em>{{ st.date | default('30.11') }}</em>
                </div>
                <div class="sn-launch-suppliers">
                  {% for supplier in slide.blocks %}
                    {% set sp = supplier.settings %}
                    {% set logo = sp.logo | settings_image_url('large') %}
                    <div class="sn-launch-supplier">
                      <span class="sn-launch-logo">
                        {% if logo %}
                          <img src="{{ logo }}" alt="{{ sp.name }}" width="48" height="48" loading="lazy">
                        {% else %}
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z" stroke="currentColor" stroke-width="1.6"/><path d="M8 9V7a4 4 0 0 1 8 0v2" stroke="currentColor" stroke-width="1.6"/></svg>
                        {% endif %}
                      </span>
                      <strong>{{ sp.name }}</strong>
                      <small>{{ sp.segment | default('Selecionado') }}</small>
                    </div>
                  {% endfor %}
                </div>
              </div>
            </div>
          </div>

        {% elseif slide.type == 'slide-categories' %}
          <div class="sn-hero3-cats">
            <div class="sn-container sn-cats-grid">
              <div class="sn-cats-copy">
                <span class="sn-slide-kicker"><i aria-hidden="true"></i>{{ st.kicker | default('Categorias') }}</span>
                <h2 class="sn-cats-title">{{ st.title | default('Todas as categorias em um só lugar') }}</h2>
                <p class="sn-cats-sub">{{ st.subtitle | default('Filtre pelo que você precisa e chegue ao produto em segundos.') }}</p>
                <div class="sn-cats-filter">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                  <label class="sn-visually-hidden" for="hero3-cat-filter">Filtrar categorias</label>
                  <input id="hero3-cat-filter" data-hero-cat-filter type="search" placeholder="{{ st.filter_placeholder | default('Filtrar categorias...') }}" autocomplete="off">
                </div>
                <a class="sn-slide-btn" href="{{ store.url }}{{ st.cta_link | default('/catalog') }}">{{ st.cta_label | default('Ver catálogo') }}</a>
              </div>

              <div class="sn-cats-wall" data-hero-cat-grid>
                {% for category in slide.blocks %}
                  {% set cp = category.settings %}
                  <a class="sn-cat-chip" href="{{ store.url }}{{ cp.link | default('/catalog') }}" data-cat-label="{{ cp.label }}">
                    <span class="sn-cat-chip-icon">
                      {% if cp.image %}<img src="{{ cp.image | settings_image_url('large') }}" alt="" width="36" height="36" loading="lazy">{% endif %}
                    </span>
                    <span>{{ cp.label }}</span>
                  </a>
                {% endfor %}
              </div>
              <p class="sn-cats-empty" data-hero-cat-empty hidden>Nenhuma categoria encontrada.</p>
            </div>
          </div>
        {% endif %}
      </article>
    {% endfor %}
  </div>

  <div class="sn-hero3-wipe" aria-hidden="true"></div>
  <div class="sn-hero3-shutter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>

  <div class="sn-hero3-controls">
    <div class="sn-container sn-hero3-controls-inner">
      <div class="sn-hero3-dots" role="tablist" aria-label="Slides">
        {% for slide in section.blocks %}
          <button
            class="sn-hero3-dot{% if loop.first %} is-active{% endif %}"
            type="button"
            role="tab"
            data-hero3-dot="{{ loop.index0 }}"
            aria-selected="{% if loop.first %}true{% else %}false{% endif %}"
          >
            <span>0{{ loop.index }}</span>
            <em>{{ slide.settings.nav_label | default('Slide') }}</em>
          </button>
        {% endfor %}
      </div>
      <div class="sn-hero3-nav">
        <span class="sn-hero3-count"><b data-hero3-current>01</b><i>/</i>{{ section.blocks | length }}</span>
        <button type="button" data-hero3-prev aria-label="Slide anterior">←</button>
        <button type="button" data-hero3-next aria-label="Próximo slide">→</button>
      </div>
      <div class="sn-hero3-progress" aria-hidden="true"><span data-hero3-progress></span></div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Hero showcase",
  "icon": "SparklesIcon",
  "wrapper": "section",
  "class": "section section-hero3",
  "blocks": [
    { "type": "slide-tech" },
    { "type": "slide-launch" },
    { "type": "slide-categories" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "toggle", "id": "autoplay", "label": "Autoplay", "default": true },
    { "type": "setting", "setting_type": "range", "id": "interval", "label": "Intervalo (ms)", "min": 5000, "max": 15000, "step": 1000, "default": 9000 }
  ]
}
{% endschema %}
