{% set s = section.settings %}
<section
  class="sn-drop"
  id="drop-1212"
  data-drop
  data-drop-start="{{ s.start_date | default('2026-11-01T00:00:00-03:00') }}"
  data-drop-target="{{ s.target_date | default('2026-12-12T23:59:59-03:00') }}"
>
  <div class="sn-drop-bg" aria-hidden="true">
    <span class="sn-drop-watermark">12.12</span>
  </div>

  <div class="sn-container sn-drop-grid">
    <div class="sn-drop-copy">
      <span class="sn-drop-kicker"><i aria-hidden="true"></i>{{ s.eyebrow | default('Drop') }}</span>
      <div class="sn-drop-number">{{ s.number | default('12.12') }}</div>
      <h2 class="sn-drop-title">{{ s.title | default('Ofertas em dobro') }}</h2>
      <p class="sn-drop-sub">{{ s.subtitle | default('O maior lote do ano começa em 12.12. Aqueça o carrinho e garanta as condições especiais.') }}</p>

      <div class="sn-drop-actions">
        <a class="sn-drop-btn" href="{{ store.url }}{{ s.cta_link | default('/catalog') }}">{{ s.cta_label | default('Entrar no drop') }}</a>
        <a class="sn-drop-btn sn-drop-btn--ghost" href="{{ s.reminder_link | default('#newsletter') }}">{{ s.reminder_label | default('Ativar lembrete') }}</a>
      </div>

      <div class="sn-drop-feed">
        <span class="sn-drop-live"><i aria-hidden="true"></i>AO VIVO</span>
        <span data-drop-feed>{% for block in section.blocks %}{% if loop.first %}{{ block.settings.text }}{% endif %}{% endfor %}</span>
      </div>
      <span class="sn-drop-feed-list" hidden>
        {% for block in section.blocks %}<span data-drop-feed-item>{{ block.settings.text }}</span>{% endfor %}
      </span>
    </div>

    <div class="sn-drop-console">
      <div class="sn-drop-console-head">
        <span>SISTEMA ARMADO</span>
        <span class="sn-drop-online"><i aria-hidden="true"></i>ONLINE</span>
      </div>

      <div class="sn-drop-clock" role="timer" aria-label="Contagem para o drop 12.12">
        <div class="sn-drop-unit"><span data-drop-unit="days">00</span><small>dias</small></div>
        <div class="sn-drop-unit"><span data-drop-unit="hours">00</span><small>horas</small></div>
        <div class="sn-drop-unit"><span data-drop-unit="minutes">00</span><small>min</small></div>
        <div class="sn-drop-unit"><span data-drop-unit="seconds">00</span><small>seg</small></div>
      </div>

      <div class="sn-drop-progress"><span data-drop-progress></span></div>
      <div class="sn-drop-meta">
        <span data-drop-progress-label>Aquecimento 0%</span>
        <span data-drop-remaining>Calculando…</span>
      </div>

      <div class="sn-drop-console-foot">
        <span>Próximo lote</span>
        <strong>12.12</strong>
      </div>
    </div>
  </div>

  <div class="sn-drop-marquee" aria-hidden="true">
    <div class="sn-drop-marquee-track">
      <span>12.12</span><i></i><span>OFERTAS EM DOBRO</span><i></i><span>ENVIO NACIONAL</span><i></i><span>NOTA FISCAL</span><i></i>
      <span>12.12</span><i></i><span>OFERTAS EM DOBRO</span><i></i><span>ENVIO NACIONAL</span><i></i><span>NOTA FISCAL</span><i></i>
      <span>12.12</span><i></i><span>OFERTAS EM DOBRO</span><i></i><span>ENVIO NACIONAL</span><i></i><span>NOTA FISCAL</span><i></i>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Drop 12.12",
  "icon": "ClockIcon",
  "wrapper": "section",
  "class": "section section-drop",
  "blocks": [
    { "type": "drop-feed" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Drop" },
    { "type": "setting", "setting_type": "text", "id": "number", "label": "Número do drop", "default": "12.12" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Ofertas em dobro" },
    { "type": "setting", "setting_type": "textarea", "id": "subtitle", "label": "Subtítulo", "default": "O maior lote do ano começa em 12.12. Aqueça o carrinho e garanta as condições especiais." },
    { "type": "setting", "setting_type": "text", "id": "start_date", "label": "Início do aquecimento", "default": "2026-11-01T00:00:00-03:00" },
    { "type": "setting", "setting_type": "text", "id": "target_date", "label": "Data do drop", "default": "2026-12-12T23:59:59-03:00" },
    { "type": "setting", "setting_type": "text", "id": "cta_label", "label": "Botão principal", "default": "Entrar no drop" },
    { "type": "setting", "setting_type": "text", "id": "cta_link", "label": "Link principal", "default": "/catalog" },
    { "type": "setting", "setting_type": "text", "id": "reminder_label", "label": "Botão secundário", "default": "Ativar lembrete" },
    { "type": "setting", "setting_type": "text", "id": "reminder_link", "label": "Link secundário", "default": "#newsletter" }
  ]
}
{% endschema %}
