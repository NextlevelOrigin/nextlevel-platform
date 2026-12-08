{% set s = section.settings %}
{% set b_name = settings.brand_name | default(store.name | default('Sua Loja')) %}
{% set b_tag = settings.brand_tagline | default('Atacado & Atacarejo') %}
{% set u_title = settings.store_unit_title | default(s.title | default('Atendimento & Logística Comercial')) %}
{% set u_addr = settings.store_address | default(s.address | default('Consulte nosso endereço físico ou solicite envio para todo o Brasil')) %}
{% set u_hours = settings.store_hours | default(s.hours | default('Segunda a sexta, das 8h às 16h')) %}
{% set u_exc = settings.store_excursion_note | default(s.excursion_note | default('Entrega programada e envio para todo o Brasil')) %}
{% set u_email = settings.store_email | default(store.email | default('')) %}
{% set u_phone = settings.store_phone | default(store.phone | default('')) %}
<section id="unidade-bras" class="py-10 bg-slate-50 text-slate-900 border-t border-slate-200" data-section-id="{{ section.id }}" data-section-type="store-location">
  <div class="lf-container">
    <div class="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-7">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7">
          <div class="flex items-center gap-3 mb-3">
            <a href="#topo" class="inline-flex items-center gap-2.5 text-slate-900 no-underline" aria-label="{{ b_name }}">
              {% if settings.logo %}<img src="{{ settings.logo | image_url }}" alt="{{ b_name }}" class="h-9 w-auto max-w-[170px] object-contain">{% else %}<span class="w-9 h-9 rounded-xl bg-slate-900 border border-blue-800 text-sky-400 font-black text-sm inline-flex items-center justify-center">{{ b_name | slice(0, 2) | upper }}</span>{% endif %}
              <div class="flex flex-col leading-none">
                <span class="text-sm font-black tracking-wide text-slate-900 uppercase">{{ b_name }}</span>
                <span class="text-[10px] font-extrabold tracking-widest text-blue-700 mt-1 uppercase">{{ b_tag }}</span>
              </div>
            </a>
          </div>
          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">{{ u_title }}</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{{ u_addr }} • {{ u_hours }}{% if u_email %} • E-mail: <span class="text-blue-700 font-semibold">{{ u_email }}</span>{% endif %}.</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[11px] font-extrabold text-blue-700">1. Localização</div><div class="text-[11px] text-slate-600 mt-1">{{ u_addr }}</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[11px] font-extrabold text-blue-700">2. Unidade</div><div class="text-[11px] text-slate-600 mt-1">{{ u_title }}</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[11px] font-extrabold text-blue-700">3. Horário</div><div class="text-[11px] text-slate-600 mt-1">{{ u_hours }}</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[11px] font-extrabold text-blue-700">4. Logística</div><div class="text-[11px] text-slate-600 mt-1">{{ u_exc }}</div></div>
          </div>
        </div>
        <div class="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
          <h3 class="text-sm font-extrabold text-slate-900 mb-2.5">{{ s.howto_title | default('Como Funciona o Pedido') }}</h3>
          <ul class="space-y-2 text-xs text-slate-700 mb-4">
            <li>• <strong>Grade Aberta:</strong> Clique em Adicionar para levar <strong>1 un</strong> ou use os atalhos de <strong>10 un, 25 un e 50 un</strong>.</li>
            <li>• <strong>Preço Transparente:</strong> Os atalhos multiplicam pelo custo unitário real do catálogo.</li>
            <li>• <strong>Entrega &amp; Retirada:</strong> {{ u_exc }}.</li>
            {% if u_email or u_phone %}<li>• <strong>Contato:</strong> {{ u_email }}{% if u_email and u_phone %} • {% endif %}{{ u_phone }}</li>{% endif %}
          </ul>
          <a href="#topo" class="w-full min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs inline-flex items-center justify-center transition">Explorar Catálogo Completo</a>
        </div>
      </div>
    </div>
  </div>
</section>
