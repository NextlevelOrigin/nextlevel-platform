{% set s = section.settings %}
{% set wa_phone = s.whatsapp | default('5511941633552') %}
{% set email = store.email | default(s.email) | default('contato@luisfornecedor.com.br') %}

<!-- PHYSICAL WHOLESALE STORE IDENTITY (LOJA L2099 - BRÁS) — LIGHT THEME -->
<section id="unidade-bras" class="py-10 bg-slate-50 text-slate-900 border-t border-slate-200">
  <div class="lf-container">
    <div class="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-7">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7">
          <div class="flex items-center gap-3 mb-3">
            <a href="#topo" class="inline-flex items-center gap-2.5 text-slate-900 no-underline" aria-label="Luis Fornecedor">
              <svg viewBox="0 0 44 44" width="36" height="36" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="lfArrowGradStore" x1="4" y1="38" x2="40" y2="6" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#1D4ED8"/>
                    <stop offset="55%" stop-color="#0284C7"/>
                    <stop offset="100%" stop-color="#38BDF8"/>
                  </linearGradient>
                </defs>
                <rect x="1.5" y="1.5" width="41" height="41" rx="11" fill="#0F172A" stroke="#1E3A8A" stroke-width="1.5"/>
                <path d="M9 31C14 34 25 32 33 21" stroke="url(#lfArrowGradStore)" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M13 24V13h10l-3.5 3.5L26 23l-4.5 4.5-6.5-6.5L13 24Z" fill="url(#lfArrowGradStore)"/>
                <path d="M25 11h9v9l-3-3-6 6-3-3 6-6-3-3Z" fill="#E2E8F0"/>
              </svg>
              <div class="flex flex-col leading-none">
                <span class="text-sm font-black tracking-wide text-slate-900">LUIS FORNECEDOR</span>
                <span class="text-[10px] font-extrabold tracking-widest text-blue-700 mt-1">LOJA L2099 • CIRCUITO DE COMPRAS</span>
              </div>
            </a>
          </div>

          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">{{ s.title | default('Loja L2099 — 2º andar, Corredor D Azul') }}</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            {{ s.address_line | default('Circuito de Compras — Rua São Caetano, 812, Brás, São Paulo - SP • Atendimento de segunda a sexta, das 8h às 16h') }} • E-mail: <span class="text-blue-700 font-semibold">{{ email }}</span>.
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[11px] font-extrabold text-blue-700">1. Endereço</div>
              <div class="text-[11px] text-slate-600 mt-1">Rua São Caetano, 812 — Brás, SP.</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[11px] font-extrabold text-blue-700">2. Localização</div>
              <div class="text-[11px] text-slate-600 mt-1">Loja L2099, 2º andar, Corredor D Azul.</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[11px] font-extrabold text-blue-700">3. Horário</div>
              <div class="text-[11px] text-slate-600 mt-1">Segunda a sexta, das 8h às 16h.</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[11px] font-extrabold text-blue-700">4. Excursões</div>
              <div class="text-[11px] text-slate-600 mt-1">Entrega em ônibus fixo por R$ 50,00.</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
          <h3 class="text-sm font-extrabold text-slate-900 mb-2.5">Como Funciona o Pedido</h3>
          <ul class="space-y-2 text-xs text-slate-700 mb-4">
            <li>• <strong>Grade Aberta:</strong> Clique em Adicionar para levar <strong>1 un</strong> ou use os atalhos de <strong>10 un, 25 un e 50 un</strong> para agilizar a quantidade no carrinho.</li>
            <li>• <strong>Sem Desconto Fictício nos Atalhos:</strong> Os atalhos de quantidade multiplicam pelo custo unitário da tabela de atacado.</li>
            <li>• <strong>Ônibus de Excursão:</strong> Taxa fixa de <strong>R$ 50,00</strong> para entrega no ônibus de excursão.</li>
            <li>• <strong>Contato Oficial:</strong> {{ email }} • (11) 94163-3552.</li>
          </ul>
          <a href="https://wa.me/{{ wa_phone }}?text=Ol%C3%A1%20Luis%20Fornecedor%2C%20vim%20do%20cat%C3%A1logo%20(Loja%20L2099%2C%202%C2%BA%20andar%2C%20Corredor%20D%20Azul%20-%20Rua%20S%C3%A3o%20Caetano%2C%20812)." target="_blank" rel="noopener" class="w-full min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs inline-flex items-center justify-center transition">
            Falar com Luis Fornecedor • (11) 94163-3552
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "t:names.store-location",
  "icon": "MapPinIcon",
  "wrapper": "div",
  "class": "section section-store-location",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "title",
      "label": "Título da unidade",
      "default": "Loja L2099 — 2º andar, Corredor D Azul"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "address_line",
      "label": "Endereço e expediente",
      "default": "Circuito de Compras — Rua São Caetano, 812, Brás, São Paulo - SP • Atendimento de segunda a sexta, das 8h às 16h"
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
      "id": "whatsapp",
      "label": "WhatsApp (somente dígitos)",
      "default": "5511941633552"
    }
  ]
}
{% endschema %}
