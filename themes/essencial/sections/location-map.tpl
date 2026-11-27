{% set s = section.settings %}
{% set photo_1 = s.photo_1 | settings_image_url('large') %}
{% set photo_2 = s.photo_2 | settings_image_url('large') %}
{% set address_full = s.address_full | default('Circuito de Compras - Feira da Madrugada, Rua São Caetano, 812 - Brás, São Paulo - SP, 01104-001. Loja L2099, 2º andar, corredor D azul.') %}
<section class="sn-section sn-loc" id="localizacao">
  <div class="sn-container">
    <header class="sn-sec-head">
      <div>
        <span class="sn-eyebrow">{{ s.eyebrow | default('Localização') }}</span>
        <h2 class="sn-sec-title">{{ s.title | default('Onde nos encontrar') }}</h2>
        <p class="sn-sec-sub">{{ s.subtitle | default('No coração do Brás, no 2º piso do Circuito de Compras.') }}</p>
      </div>
      <span class="sn-loc-floor-badge"><i aria-hidden="true"></i>{{ s.floor_label | default('2º piso') }} · {{ s.corridor_label | default('Corredor D · azul') }}</span>
    </header>

    <div class="sn-loc-panel">
      <div class="sn-loc-info">
        <div class="sn-loc-address">
          <span class="sn-loc-address-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.6"/></svg>
          </span>
          <div>
            <strong>{{ s.address_name | default('Circuito de Compras — Feira da Madrugada') }}</strong>
            <span>{{ s.address_line_1 | default('Rua São Caetano, 812 — Brás') }}</span>
            <span>{{ s.address_line_2 | default('São Paulo, SP · 01104-001') }}</span>
          </div>
        </div>

        <div class="sn-loc-tags">
          <span>{{ s.floor_label | default('2º andar') }}</span>
          <span>{{ s.corridor_label | default('Corredor D · azul') }}</span>
          <span>Loja {{ s.store_code | default('L2099') }}</span>
        </div>

        <p class="sn-loc-hint">{{ s.proximity | default('A cerca de 30% do caminho desde a praça de alimentação, no corredor central.') }}</p>

        <div
          class="sn-hours"
          data-hours
          data-open-hour="{{ s.open_hour | default(8) }}"
          data-close-hour="{{ s.close_hour | default(16) }}"
          data-open-days="{{ s.open_days | default('1,2,3,4,5') }}"
        >
          <div class="sn-hours-dial">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle class="sn-hours-track" cx="60" cy="60" r="48"/>
              <circle class="sn-hours-arc" data-hours-arc cx="60" cy="60" r="48" transform="rotate(-90 60 60)"/>
              <g data-hours-hand transform="rotate(0 60 60)">
                <circle class="sn-hours-dot" cx="60" cy="12" r="4.5"/>
                <line class="sn-hours-line" x1="60" y1="12" x2="60" y2="22"/>
              </g>
            </svg>
            <span class="sn-hours-center"><b data-hours-clock>--:--</b><small>horário local</small></span>
          </div>
          <div class="sn-hours-copy">
            <span class="sn-hours-status" data-hours-status><i aria-hidden="true"></i>Verificando</span>
            <strong>{{ s.hours | default('Segunda a sexta, 8h às 16h') }}</strong>
            <span class="sn-hours-next" data-hours-next>Calculando…</span>
            <div class="sn-hours-week" data-hours-week>
              <span data-day="1">S</span><span data-day="2">T</span><span data-day="3">Q</span><span data-day="4">Q</span><span data-day="5">S</span><span data-day="6">S</span><span data-day="0">D</span>
            </div>
          </div>
        </div>

        <div class="sn-loc-actions">
          <a class="sn-loc-btn sn-loc-btn--google" href="{{ s.google_maps_url | default('https://www.google.com/maps/search/?api=1&amp;query=Circuito%20de%20Compras%20Feira%20da%20Madrugada%20Rua%20S%C3%A3o%20Caetano%20812%20Br%C3%A1s%20S%C3%A3o%20Paulo') }}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" stroke-width="1.7"/></svg>
            Google Maps
          </a>
          <a class="sn-loc-btn sn-loc-btn--waze" href="{{ s.waze_url | default('https://waze.com/ul?q=Circuito%20de%20Compras%20Feira%20da%20Madrugada%20Rua%20S%C3%A3o%20Caetano%20812%20Br%C3%A1s%20S%C3%A3o%20Paulo&amp;navigate=yes') }}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17c-2.2 0-4-1.8-4-4 0-1.7 1.1-3.2 2.7-3.7C6.2 6.1 9 4 12.3 4c3.6 0 6.4 2.6 6.7 6.1 1.2.5 2 1.7 2 3.1 0 1.9-1.5 3.4-3.4 3.4H7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9.5" cy="12.5" r="1" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1" fill="currentColor"/></svg>
            Waze
          </a>
          <button class="sn-loc-btn sn-loc-btn--ghost" type="button" data-copy-address data-address="{{ address_full | replace('"', '&quot;') }}">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="1.6"/></svg>
            Copiar endereço
          </button>
        </div>

        <div class="sn-loc-photos">
          {% if photo_1 %}
            <img src="{{ photo_1 }}" alt="{{ s.photo_alt | default('Foto do local') }}" width="400" height="260" loading="lazy">
          {% else %}
            <span class="sn-loc-photo-placeholder" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.4"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
              <small>Foto do local</small>
            </span>
          {% endif %}
          {% if photo_2 %}
            <img src="{{ photo_2 }}" alt="{{ s.photo_alt | default('Foto do local') }}" width="400" height="260" loading="lazy">
          {% else %}
            <span class="sn-loc-photo-placeholder" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.4"/><path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
              <small>Foto do local</small>
            </span>
          {% endif %}
        </div>
      </div>

      <div class="sn-loc-map" data-loc-map>
        <div class="sn-loc-map-toolbar">
          <div class="sn-loc-floors" aria-label="Andares">
            <span>1º</span><span class="is-active">2º</span><span>3º</span>
          </div>
          <span class="sn-loc-map-note">{{ s.map_note | default('Mapa ilustrativo · 2.000 lojas em 3 andares') }}</span>
          <div class="sn-loc-map-actions">
            <button type="button" class="sn-loc-map-btn" data-map-route aria-pressed="true">Ocultar rota</button>
            <button type="button" class="sn-loc-map-btn" data-map-zoom-out aria-label="Diminuir zoom">−</button>
            <button type="button" class="sn-loc-map-btn" data-map-zoom-in aria-label="Aumentar zoom">+</button>
            <button type="button" class="sn-loc-map-btn" data-map-reset aria-label="Centralizar mapa">⌖</button>
          </div>
        </div>

        <div class="sn-loc-map-viewport">
          <div class="sn-loc-map-canvas" data-map-canvas>
            <svg viewBox="0 0 1000 640" role="img" aria-label="Mapa ilustrativo do 2º piso: corredor central D azul, praça de alimentação no canto superior direito e loja L2099 no corredor, a cerca de 30% da praça de alimentação.">
              <defs>
                <pattern id="locGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgba(120,180,255,.08)" stroke-width="1"/>
                </pattern>
                <linearGradient id="locCorridor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#0C2A4D"/>
                  <stop offset="1" stop-color="#0A1E38"/>
                </linearGradient>
              </defs>

              <rect width="1000" height="640" rx="28" fill="#07101F"/>
              <rect width="1000" height="640" rx="28" fill="url(#locGrid)"/>

              <g class="sn-map-shops" fill="#0E1A2C" stroke="#1C2E4A" stroke-width="1.2">
                <rect x="60" y="50" width="80" height="80" rx="8"/><rect x="150" y="50" width="80" height="80" rx="8"/><rect x="240" y="50" width="80" height="80" rx="8"/><rect x="330" y="50" width="80" height="80" rx="8"/><rect x="420" y="50" width="80" height="80" rx="8"/><rect x="510" y="50" width="80" height="80" rx="8"/><rect x="600" y="50" width="80" height="80" rx="8"/><rect x="690" y="50" width="80" height="80" rx="8"/>
                <rect x="60" y="200" width="80" height="70" rx="8"/><rect x="150" y="200" width="80" height="70" rx="8"/><rect x="240" y="200" width="80" height="70" rx="8"/><rect x="330" y="200" width="80" height="70" rx="8"/><rect x="420" y="200" width="80" height="70" rx="8"/><rect x="510" y="200" width="80" height="70" rx="8"/><rect x="600" y="200" width="80" height="70" rx="8"/><rect x="690" y="200" width="80" height="70" rx="8"/>
                <rect x="60" y="390" width="80" height="70" rx="8"/><rect x="150" y="390" width="80" height="70" rx="8"/><rect x="240" y="390" width="80" height="70" rx="8"/><rect x="330" y="390" width="80" height="70" rx="8"/><rect x="420" y="390" width="80" height="70" rx="8"/><rect x="510" y="390" width="80" height="70" rx="8"/><rect x="600" y="390" width="80" height="70" rx="8"/><rect x="690" y="390" width="80" height="70" rx="8"/>
                <rect x="60" y="490" width="80" height="80" rx="8"/><rect x="150" y="490" width="80" height="80" rx="8"/><rect x="240" y="490" width="80" height="80" rx="8"/><rect x="330" y="490" width="80" height="80" rx="8"/><rect x="420" y="490" width="80" height="80" rx="8"/><rect x="510" y="490" width="80" height="80" rx="8"/><rect x="600" y="490" width="80" height="80" rx="8"/><rect x="690" y="490" width="80" height="80" rx="8"/>
              </g>

              <g fill="#5C7799" font-size="10" font-family="Sora, sans-serif" text-anchor="middle">
                <text x="100" y="143">L2010</text><text x="280" y="143">L2022</text><text x="460" y="143">L2034</text><text x="640" y="143">L2046</text>
                <text x="100" y="483">L2100</text><text x="280" y="483">L2112</text><text x="460" y="483">L2124</text><text x="730" y="483">L2136</text>
              </g>

              <g class="sn-map-food">
                <rect x="790" y="150" width="170" height="360" rx="18" fill="#2A1C0B" stroke="#7A4A12" stroke-width="2"/>
                <g transform="translate(875,235)" stroke="#F8B84E" stroke-width="2.4" stroke-linecap="round" fill="none">
                  <path d="M-8 -18v14a4 4 0 0 0 8 0v-14M-4 -18v10M4 -18v36M4 -18c8 0 8 12 0 12"/>
                </g>
                <text x="875" y="315" text-anchor="middle" fill="#F8B84E" font-size="17" font-weight="700" font-family="Sora, sans-serif">Praça de</text>
                <text x="875" y="337" text-anchor="middle" fill="#F8B84E" font-size="17" font-weight="700" font-family="Sora, sans-serif">alimentação</text>
              </g>

              <rect x="40" y="290" width="750" height="80" rx="16" fill="url(#locCorridor)" stroke="#1E5A9E" stroke-width="2"/>
              <path d="M60 352H770" stroke="#35D6FF" stroke-width="3" stroke-dasharray="12 12" opacity=".7"/>
              <text x="70" y="318" fill="#7FDBFF" font-size="20" font-weight="800" letter-spacing="1" font-family="Sora, sans-serif">{{ s.corridor_label | default('CORREDOR D · AZUL') }}</text>

              <g class="sn-map-route">
                <path d="M790 330 L610 330" fill="none" stroke="#35D6FF" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>
                <circle cx="790" cy="330" r="7" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3"/>
                <rect x="655" y="296" width="145" height="26" rx="13" fill="#05070D" stroke="#1E5A9E"/>
                <text x="727" y="314" text-anchor="middle" fill="#7FDBFF" font-size="12" font-weight="700" font-family="Sora, sans-serif">{{ s.route_label | default('≈30% do caminho') }}</text>
              </g>

              <g class="sn-map-pin" transform="translate(610,330)" tabindex="0" role="button" aria-label="Loja {{ s.store_code | default('L2099') }}, corredor D, 2º piso">
                <title>Loja {{ s.store_code | default('L2099') }} — corredor D, 2º piso, a cerca de 30% da praça de alimentação.</title>
                <circle class="sn-map-pulse" r="30" fill="#1E7BFF" opacity=".18"/>
                <circle r="13" fill="#1E7BFF" stroke="#FFFFFF" stroke-width="4"/>
                <circle r="4.5" fill="#FFFFFF"/>
                <g transform="translate(0,-44)">
                  <rect x="-38" y="-20" width="76" height="26" rx="13" fill="#05070D"/>
                  <text x="0" y="-2" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="Sora, sans-serif">{{ s.store_code | default('L2099') }}</text>
                </g>
              </g>

              <g fill="#9FB3D9" font-size="13" font-weight="600" font-family="Sora, sans-serif">
                <g transform="translate(470,610)">
                  <circle r="14" fill="rgba(16,185,129,.15)" stroke="#10B981"/>
                  <path d="M-5 4 0 -3 5 4M0 -3v-5" stroke="#34D399" stroke-width="2" fill="none" stroke-linecap="round"/>
                  <text x="22" y="4">Acesso · escada rolante</text>
                </g>
                <g transform="translate(90,610)">
                  <circle r="14" fill="rgba(245,158,11,.15)" stroke="#F59E0B"/>
                  <path d="M-6 -4h12v7H-6zM-8 3v3M8 3v3" stroke="#F8B84E" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                  <text x="22" y="4">Terminal / estacionamento</text>
                </g>
              </g>

              <g transform="translate(900,590)">
                <circle r="18" fill="#0E1A2C" stroke="#1C2E4A"/>
                <path d="M0 -9 4 6 0 3 -4 6Z" fill="#1E7BFF"/>
                <text x="0" y="28" text-anchor="middle" fill="#9FB3D9" font-size="10" font-weight="700" font-family="Sora, sans-serif">N</text>
              </g>
            </svg>
          </div>
        </div>

        <div class="sn-loc-legend">
          <span><i class="is-food"></i>Praça de alimentação</span>
          <span><i class="is-corridor"></i>{{ s.corridor_label | default('Corredor D · azul') }}</span>
          <span><i class="is-store"></i>Loja {{ s.store_code | default('L2099') }}</span>
          <span><i class="is-access"></i>Acesso</span>
        </div>
      </div>
    </div>

    {% if section.blocks | length > 0 %}
      <div class="sn-loc-steps">
        {% for block in section.blocks %}
          {% set b = block.settings %}
          <div class="sn-loc-step" {{ block | block_attributes }}>
            <span class="sn-loc-step-number">{{ loop.index }}</span>
            <div>
              <strong>{{ b.title }}</strong>
              <small>{{ b.text }}</small>
            </div>
          </div>
        {% endfor %}
      </div>
    {% endif %}
  </div>
</section>

{% schema %}
{
  "name": "Localização",
  "icon": "MapPinIcon",
  "wrapper": "section",
  "class": "section section-location",
  "blocks": [
    { "type": "step" }
  ],
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Localização" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Onde nos encontrar" },
    { "type": "setting", "setting_type": "text", "id": "subtitle", "label": "Subtítulo", "default": "No coração do Brás, no 2º piso do Circuito de Compras." },
    { "type": "setting", "setting_type": "text", "id": "address_name", "label": "Nome do local", "default": "Circuito de Compras — Feira da Madrugada" },
    { "type": "setting", "setting_type": "text", "id": "address_line_1", "label": "Endereço", "default": "Rua São Caetano, 812 — Brás" },
    { "type": "setting", "setting_type": "text", "id": "address_line_2", "label": "Cidade/CEP", "default": "São Paulo, SP · 01104-001" },
    { "type": "setting", "setting_type": "textarea", "id": "address_full", "label": "Endereço completo (copiar)", "default": "Circuito de Compras - Feira da Madrugada, Rua São Caetano, 812 - Brás, São Paulo - SP, 01104-001. Loja L2099, 2º andar, corredor D azul." },
    { "type": "setting", "setting_type": "text", "id": "floor_label", "label": "Piso", "default": "2º piso" },
    { "type": "setting", "setting_type": "text", "id": "corridor_label", "label": "Corredor", "default": "Corredor D · azul" },
    { "type": "setting", "setting_type": "text", "id": "store_code", "label": "Número da loja", "default": "L2099" },
    { "type": "setting", "setting_type": "text", "id": "proximity", "label": "Referência", "default": "A cerca de 30% do caminho desde a praça de alimentação, no corredor central." },
    { "type": "setting", "setting_type": "text", "id": "route_label", "label": "Rótulo da rota", "default": "≈30% do caminho" },
    { "type": "setting", "setting_type": "text", "id": "hours", "label": "Horário (texto)", "default": "Segunda a sexta, 8h às 16h" },
    { "type": "setting", "setting_type": "text", "id": "open_hour", "label": "Hora de abertura (0-23)", "default": "8" },
    { "type": "setting", "setting_type": "text", "id": "close_hour", "label": "Hora de fechamento (0-23)", "default": "16" },
    { "type": "setting", "setting_type": "text", "id": "open_days", "label": "Dias abertos (0=dom · 1=seg ... 6=sáb)", "default": "1,2,3,4,5" },
    { "type": "setting", "setting_type": "text", "id": "google_maps_url", "label": "Link Google Maps" },
    { "type": "setting", "setting_type": "text", "id": "waze_url", "label": "Link Waze" },
    { "type": "setting", "setting_type": "text", "id": "map_note", "label": "Observação do mapa", "default": "Mapa ilustrativo · 2.000 lojas em 3 andares" },
    { "type": "setting", "setting_type": "image_picker", "id": "photo_1", "label": "Foto 1 (opcional)" },
    { "type": "setting", "setting_type": "image_picker", "id": "photo_2", "label": "Foto 2 (opcional)" },
    { "type": "setting", "setting_type": "text", "id": "photo_alt", "label": "Texto alternativo das fotos", "default": "Foto do local" }
  ]
}
{% endschema %}
