{% set s = section.settings %}
{% set target = s.target_date | default('2026-12-12T23:59:59-03:00') %}
{% set date_label = s.date_label | default('12.12') %}
{% set title = s.title | default('Ofertas em dobro') %}
{% set subtitle = s.subtitle | default('Prepare-se: tecnologia, perfumes e relógios com condições especiais.') %}
{% set cta_label = s.cta_label | default('Ver ofertas') %}
{% set cta_link = s.cta_link | default('/catalog') %}
{% set ended = s.ended_text | default('É hoje! Ofertas liberadas.') %}
{% set href = cta_link %}
{% if cta_link and cta_link != '#' and not (cta_link | is_external) %}
  {% set href = store.url ~ cta_link %}
{% endif %}

<section
  class="sn-countdown"
  id="double-date"
  data-countdown="{{ target }}"
  aria-label="{{ date_label }} — {{ title }}"
>
  <span class="sn-countdown-tech" aria-hidden="true"></span>
  <div class="sn-container sn-countdown-inner">
    <div class="sn-countdown-copy">
      <span class="sn-countdown-kicker">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>
        {{ date_label }} • Tempo limitado
      </span>
      <h2 class="sn-countdown-title">{{ title }}</h2>
      <p class="sn-countdown-subtitle">{{ subtitle }}</p>
      <a class="sn-countdown-cta" href="{{ href }}">
        <span class="sn-countdown-camera" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 8h3l1.5-2h7L17 8h3v10H4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><circle cx="12" cy="13" r="3.2" stroke="currentColor" stroke-width="1.6"></circle></svg>
        </span>
        {{ cta_label }}
      </a>
    </div>

    <div class="sn-countdown-clock" role="timer" aria-live="polite" aria-label="Contagem regressiva para {{ date_label }}">
      <span class="sn-countdown-island-dot" aria-hidden="true"></span>
      <div class="sn-countdown-unit">
        <strong data-countdown-days>00</strong>
        <span>Dias</span>
      </div>
      <span class="sn-countdown-sep" aria-hidden="true">:</span>
      <div class="sn-countdown-unit">
        <strong data-countdown-hours>00</strong>
        <span>Horas</span>
      </div>
      <span class="sn-countdown-sep" aria-hidden="true">:</span>
      <div class="sn-countdown-unit">
        <strong data-countdown-minutes>00</strong>
        <span>Min</span>
      </div>
      <span class="sn-countdown-sep" aria-hidden="true">:</span>
      <div class="sn-countdown-unit">
        <strong data-countdown-seconds>00</strong>
        <span>Seg</span>
      </div>
    </div>

    <p class="sn-countdown-live" data-countdown-live hidden>{{ ended }}</p>
  </div>
</section>

{% schema %}
{
  "name": "t:names.countdown",
  "icon": "ClockIcon",
  "wrapper": "section",
  "class": "section section-countdown",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "target_date",
      "label": "t:settings.target_date",
      "default": "2026-12-12T23:59:59-03:00"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "date_label",
      "label": "t:settings.date_label",
      "default": "12.12"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "t:settings.title",
      "default": "Ofertas em dobro"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "subtitle",
      "label": "t:settings.subtitle",
      "default": "Prepare-se: tecnologia, perfumes e relógios com condições especiais."
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_label",
      "label": "t:settings.cta_label",
      "default": "Ver ofertas"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_link",
      "label": "t:settings.link",
      "default": "/catalog"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "ended_text",
      "label": "t:settings.ended_text",
      "default": "É hoje! Ofertas liberadas."
    }
  ]
}
{% endschema %}
