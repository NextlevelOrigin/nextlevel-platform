{% set s = section.settings %}
{% set brand = s.brand_name | default(settings.brand_name) | default(store.name) | default('LUIS FORNECEDOR') %}
{% set email = store.email | default(s.email) | default('contato@luisfornecedor.com.br') %}

<!-- FOOTER WITH LUIS FORNECEDOR LOGO -->
<footer class="bg-slate-950 text-slate-400 border-t border-slate-900 py-6 text-xs">
  <div class="lf-container flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
    <a href="{% if template == 'home' %}#topo{% else %}{{ store.url }}{% endif %}" class="lf-brand-lockup" aria-label="Luis Fornecedor — Voltar ao topo">
      {% if store.logo %}
        <img src="{{ store.logo }}" alt="{{ brand }}" class="lf-brand-custom-img">
      {% else %}
        <svg viewBox="0 0 44 44" width="34" height="34" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="lfArrowGradFooter" x1="4" y1="38" x2="40" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1D4ED8"/>
              <stop offset="55%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#93C5FD"/>
            </linearGradient>
          </defs>
          <rect x="1.5" y="1.5" width="41" height="41" rx="11" fill="#0F172A" stroke="#1E3A8A" stroke-width="1.5"/>
          <path d="M9 31C14 34 25 32 33 21" stroke="url(#lfArrowGradFooter)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M13 24V13h10l-3.5 3.5L26 23l-4.5 4.5-6.5-6.5L13 24Z" fill="url(#lfArrowGradFooter)"/>
          <path d="M25 11h9v9l-3-3-6 6-3-3 6-6-3-3Z" fill="#E2E8F0"/>
        </svg>
      {% endif %}
      <div class="lf-brand-wordmark">
        <span class="lf-brand-title">{{ brand }}</span>
        <span class="lf-brand-sub">{{ s.sub_label | default(settings.brand_tagline | default(store.tagline) | default('LOJA L2099 • 2º ANDAR • CORREDOR D AZUL')) }}</span>
      </div>
    </a>

    <div class="space-y-1">
      <div class="text-slate-300">
        {{ s.address_text | default('Circuito de Compras — Rua São Caetano, 812, Brás, São Paulo - SP • Seg a Sex, 8h às 16h') }}
      </div>
      <div class="text-slate-500">
        {{ email }} • {{ s.excursion_text | default('Ônibus fixo R$ 50,00 • (11) 94163-3552') }}
      </div>
      {% if settings.footerText %}<div class="text-slate-500 leading-relaxed">{{ settings.footerText }}</div>{% endif %}
    </div>
  </div>
</footer>

{% schema %}
{
  "name": "Rodapé Luis Fornecedor",
  "icon": "FooterIcon",
  "wrapper": "footer",
  "class": "section section-footer",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "brand_name",
      "label": "Nome da marca",
      "default": "LUIS FORNECEDOR"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "sub_label",
      "label": "Subtítulo da unidade",
      "default": "LOJA L2099 • 2º ANDAR • CORREDOR D AZUL"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "address_text",
      "label": "Endereço e expediente",
      "default": "Circuito de Compras — Rua São Caetano, 812, Brás, São Paulo - SP • Seg a Sex, 8h às 16h"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "email",
      "label": "E-mail",
      "default": "contato@luisfornecedor.com.br"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "excursion_text",
      "label": "Texto de excursão e telefone",
      "default": "Ônibus fixo R$ 50,00 • (11) 94163-3552"
    }
  ]
}
{% endschema %}
