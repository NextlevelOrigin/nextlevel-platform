<script>
window.LF_PANEL_BANNERS = [
{% for blockId in section.blockOrder %}
  {% set b = section.blocks[blockId] %}
  {% if b and not b.hidden %}
  {
    id: {{ blockId | json_encode | raw }},
    badge: {{ b.settings.eyebrow | default(s.badge) | default('') | json_encode | raw }},
    title: {{ b.settings.title | default(s.title) | default('') | json_encode | raw }},
    subtitle: {{ b.settings.subtitle | default(s.subtitle) | default('') | json_encode | raw }},
    ctaText: {{ b.settings.ctaLabel | default(s.cta_text) | default('Ver Produtos') | json_encode | raw }},
    ctaHref: {{ b.settings.link | default(s.cta_href) | default('#departments-container') | json_encode | raw }},
    secondaryText: {{ s.secondary_text | default('') | json_encode | raw }},
    secondaryHref: {{ s.secondary_href | default('#unidade-bras') | json_encode | raw }},
    desktopImg: {{ b.settings.image | default('') | json_encode | raw }},
    mobileImg: {{ b.settings.imageMobile | default('') | json_encode | raw }}
  },
  {% endif %}
{% endfor %}
];
</script>
{% set s = section.settings %}
<!-- HERO: DYNAMIC SYSTEM BANNERS + "BOAS FESTAS COM LUIS FORNECEDOR" WITH LIFE & MOTION -->
<section class="lf-hero py-5 sm:py-7" id="hero-section">
  <div class="lf-hero-particles" aria-hidden="true">
    <span class="lf-spark" style="top:16%;left:12%;--dur:6.5s"></span>
    <span class="lf-spark" style="top:28%;left:46%;--dur:8s;background:#38BDF8"></span>
    <span class="lf-spark" style="top:68%;left:24%;--dur:7.2s"></span>
    <span class="lf-spark" style="top:22%;left:84%;--dur:5.8s"></span>
    <span class="lf-spark" style="top:74%;left:78%;--dur:9s;background:#38BDF8"></span>
  </div>

  <div class="lf-container relative z-10">
    <div id="hero-content-mount">
      <!-- SSR Fallback / Initial Hydration Content -->
      <div class="lf-hero-stage p-4 sm:p-6" id="hero-swipe-zone">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div class="lg:col-span-7 space-y-3.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold">
                {{ s.badge | default('Campanha de Fim de Ano • Atacado Tech Brás') }}
              </span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {{ s.title | default('Abasteça sua loja com preços de atacado') }}
            </h1>
            <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {{ s.subtitle | default('Grade aberta a partir de 1 unidade, cálculo transparente de margem e envio rápido para todo o Brasil.') }}
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <a href="{{ s.cta_href | default('#dept-arabes') }}" class="lf-shimmer-btn min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center transition">
                {{ s.cta_text | default('Ver Árabes, Cremes & Bodysplash') }}
              </a>
              <a href="{{ s.secondary_href | default('#dept-smartwatches') }}" class="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs inline-flex items-center justify-center transition">
                {{ s.secondary_text | default('Smartwatches & Eletrônicos') }}
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-slate-700/90 shadow-2xl bg-slate-950">
              <svg viewBox="0 0 640 420" width="640" height="420" fill="none" role="img" aria-label="Luis e Andreza na Unidade Comercial — Abasteça sua loja com preços de atacado">
                <defs>
                  <linearGradient id="lfFestBgSsr" x1="0" y1="0" x2="640" y2="420" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#090E1A"/>
                    <stop offset="55%" stop-color="#132238"/>
                    <stop offset="100%" stop-color="#0B1324"/>
                  </linearGradient>
                  <radialGradient id="lfFestGlowSsr" cx="50%" cy="35%" r="55%">
                    <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>
                    <stop offset="70%" stop-color="#F59E0B" stop-opacity="0.10"/>
                    <stop offset="100%" stop-color="#090E1A" stop-opacity="0"/>
                  </radialGradient>
                  <linearGradient id="lfShirtGradSsr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#1E293B"/>
                    <stop offset="100%" stop-color="#090D16"/>
                  </linearGradient>
                </defs>
                <rect width="640" height="420" rx="20" fill="url(#lfFestBgSsr)"/>
                <rect width="640" height="420" rx="20" fill="url(#lfFestGlowSsr)"/>
                <circle cx="96" cy="74" r="2.5" fill="#FBBF24"/>
                <circle cx="548" cy="68" r="3" fill="#FBBF24"/>
                <circle cx="585" cy="138" r="2" fill="#38BDF8"/>
                <circle cx="64" cy="158" r="2" fill="#38BDF8"/>
                <path d="M520 56l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#FDE68A" opacity="0.9"/>
                <path d="M128 52l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5 2.5-5.5Z" fill="#FDE68A" opacity="0.8"/>
                <g>
                  <path d="M108 420c4-66 42-104 106-104s102 38 106 104H108Z" fill="url(#lfShirtGradSsr)" stroke="#334155" stroke-width="2"/>
                  <path d="M256 356l10-8v16l-10-8Z" fill="#38BDF8"/>
                  <text x="270" y="359" fill="#93C5FD" font-size="9" font-weight="800" font-family="Inter,sans-serif">LUIS</text>
                  <rect x="193" y="246" width="42" height="44" rx="14" fill="#B67B56"/>
                  <ellipse cx="214" cy="196" rx="58" ry="68" fill="#C48862"/>
                  <path d="M156 186c0-42 26-66 60-66 35 0 58 24 58 66-7-15-20-23-36-25-14-2-28 4-42 12-16 9-29 14-40 13Z" fill="#18181B"/>
                  <path d="M196 226c6-4 12-4 18-4s12 0 18 4c-6 3-12 3-18 3s-12 0-18-3Z" fill="#27272A"/>
                  <circle cx="194" cy="192" r="5" fill="#1E1B18"/>
                  <circle cx="234" cy="192" r="5" fill="#1E1B18"/>
                  <path d="M196 236c11 10 25 10 36 0" stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round"/>
                </g>
                <g>
                  <path d="M322 420c4-62 42-98 104-98s100 36 104 98H322Z" fill="url(#lfShirtGradSsr)" stroke="#334155" stroke-width="2"/>
                  <path d="M468 354l9-7v14l-9-7Z" fill="#38BDF8"/>
                  <text x="481" y="357" fill="#93C5FD" font-size="9" font-weight="800" font-family="Inter,sans-serif">LUIS</text>
                  <path d="M362 184c0-48 28-74 64-74 37 0 64 26 64 74 0 38-10 74-24 98h-80c-14-24-24-60-24-98Z" fill="#78472A"/>
                  <rect x="406" y="246" width="40" height="42" rx="14" fill="#C68B65"/>
                  <ellipse cx="426" cy="196" rx="54" ry="64" fill="#D29872"/>
                  <path d="M372 182c4-36 28-58 56-58 28 0 50 20 54 58-12-18-26-26-44-26-18 0-34 9-46 26h-20Z" fill="#8C5432"/>
                  <rect x="386" y="180" width="34" height="24" rx="7" fill="rgba(255,255,255,0.08)" stroke="#0F172A" stroke-width="3"/>
                  <rect x="432" y="180" width="34" height="24" rx="7" fill="rgba(255,255,255,0.08)" stroke="#0F172A" stroke-width="3"/>
                  <path d="M420 190h12" stroke="#0F172A" stroke-width="3"/>
                  <circle cx="403" cy="192" r="4" fill="#1E1B18"/>
                  <circle cx="449" cy="192" r="4" fill="#1E1B18"/>
                  <path d="M410 232c10 9 22 9 32 0" stroke="#7F1D1D" stroke-width="3.5" stroke-linecap="round"/>
                  <circle cx="371" cy="224" r="6" fill="#FBBF24"/>
                  <circle cx="481" cy="224" r="6" fill="#FBBF24"/>
                </g>
                <rect x="24" y="362" width="592" height="40" rx="12" fill="rgba(9,14,26,0.88)" stroke="#334155"/>
                <text x="320" y="387" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800" font-family="Inter,sans-serif">Luis &amp; Andreza • Unidade Comercial (2º andar, Corredor D Azul — Brás, SP)</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5">
        <div class="lf-pillar-card">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Grade Aberta</span>
          <strong class="text-xs font-extrabold text-white">A partir de 1 un</strong>
          <span class="text-[11px] text-slate-400">Avulso ou atalhos de 10, 25 e 50 un.</span>
        </div>
        <div class="lf-pillar-card">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Endereço Brás</span>
          <strong class="text-xs font-extrabold text-white">Unidade Comercial</strong>
          <span class="text-[11px] text-slate-400">Endereço editável no painel da loja.</span>
        </div>
        <div class="lf-pillar-card">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">Excursões</span>
          <strong class="text-xs font-extrabold text-white">Envio Nacional</strong>
          <span class="text-[11px] text-slate-400">Logística rápida para todo o Brasil.</span>
        </div>
        <div class="lf-pillar-card">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Expediente</span>
          <strong class="text-xs font-extrabold text-white">Seg a Sex • 8h–16h</strong>
          <span class="text-[11px] text-slate-400">{{ store.email | default("Atendimento comercial") }}</span>
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "t:names.hero-festas",
  "icon": "ImageIcon",
  "wrapper": "div",
  "class": "section section-hero-festas",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "badge",
      "label": "Selo da campanha",
      "default": "Campanha de Fim de Ano • Unidade Comercial (Brás)"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "Título principal",
      "default": "Abasteça sua loja com preços de atacado"
    },
    {
      "type": "setting",
      "setting_type": "textarea",
      "id": "subtitle",
      "label": "Subtítulo",
      "default": "Grade aberta a partir de 1 unidade, cálculo transparente de margem e envio rápido para todo o Brasil."
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_text",
      "label": "Texto do botão principal",
      "default": "Ver Árabes, Cremes & Bodysplash"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "cta_href",
      "label": "Link do botão principal",
      "default": "#dept-arabes"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "secondary_text",
      "label": "Texto do botão secundário",
      "default": "Smartwatches & Eletrônicos"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "secondary_href",
      "label": "Link do botão secundário",
      "default": "#dept-smartwatches"
    }
  ],
  "blocks": [
    {
      "type": "hero-slide"
    }
  ]
}
{% endschema %}
