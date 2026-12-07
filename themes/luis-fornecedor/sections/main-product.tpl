{% set s = section.settings %}
{% set p = product %}
<section class="py-8 bg-slate-50 text-slate-900 min-h-[70vh]">
  <div class="lf-container">
    <nav class="flex items-center gap-2 text-xs text-slate-500 mb-5" aria-label="Você está aqui">
      <a href="{{ store.url }}" class="hover:text-slate-900 font-semibold">Início</a>
      <span aria-hidden="true">/</span>
      <a href="{{ store.url }}/catalog" class="hover:text-slate-900 font-semibold">Catálogo</a>
      <span aria-hidden="true">/</span>
      <span class="text-slate-900 font-bold truncate">{{ p.name }}</span>
    </nav>

    <div class="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-5">
          <div class="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            {% if p.discount_percent > 0 %}
              <span class="lf-badge-topleft lf-badge--margem">-{{ p.discount_percent }}%</span>
            {% elseif p.has_stock %}
              <span class="lf-badge-topleft lf-badge--giro">Pronta Entrega</span>
            {% else %}
              <span class="lf-badge-topleft lf-badge--caixa">Sob Consulta</span>
            {% endif %}
            {% if p.images | length > 0 %}
              <img data-gallery-main src="{{ p.images[0].url }}" alt="{{ p.name }}" width="800" height="800" class="w-full h-full object-cover">
            {% else %}
              <svg viewBox="0 0 200 200" width="200" height="200" fill="none" class="w-full h-full" aria-hidden="true">
                <rect width="200" height="200" fill="#F1F5F9"/>
                <circle cx="100" cy="100" r="70" fill="#E2E8F0" opacity="0.65"/>
                <rect x="66" y="62" width="68" height="94" rx="18" fill="#0F172A" stroke="#1D4ED8" stroke-width="4"/>
                <rect x="86" y="42" width="28" height="18" rx="4" fill="#FBBF24"/>
              </svg>
            {% endif %}
          </div>
          {% if p.images | length > 1 %}
            <div class="grid grid-cols-4 gap-2 mt-3">
              {% for image in p.images %}
                <button type="button" class="aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-50" data-gallery-thumb data-src="{{ image.url }}">
                  <img src="{{ image.url }}" alt="" width="120" height="120" class="w-full h-full object-cover">
                </button>
              {% endfor %}
            </div>
          {% endif %}
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div>
            <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold">
              {% if p.has_stock %}Pronta entrega • Loja L2099{% else %}Sob consulta{% endif %}
            </span>
            <h1 class="text-xl sm:text-3xl font-extrabold text-slate-900 mt-2">{{ p.name }}</h1>
          </div>

          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-baseline justify-between gap-3">
              <div>
                <div class="text-[11px] font-semibold text-slate-500">Valor Unitário Atacado</div>
                <div class="text-2xl font-extrabold text-slate-900">{{ p.price | money }}</div>
              </div>
              {% if p.compare_at_price %}
                <div class="text-right">
                  <div class="text-[11px] font-semibold text-slate-500">Revenda Sugerida</div>
                  <div class="text-base font-bold text-slate-700">{{ p.compare_at_price | money }}</div>
                </div>
              {% endif %}
            </div>
            <p class="text-[11px] text-slate-600">Grade aberta a partir de 1 unidade. Atalhos de 10, 25 ou 50 unidades agilizam a quantidade sem desconto adicional.</p>
          </div>

          <div class="space-y-2" data-pdp-page-controls data-product-id="{{ p.id }}" data-product-name="{{ p.name | replace('"', '&quot;') }}" data-product-price="{{ p.price }}" data-product-image="{{ p.featured_image.url | default('') }}" data-product-url="{{ p.url }}">
            <div class="text-xs font-bold text-slate-700">Atalhos rápidos de quantidade:</div>
            <div class="grid grid-cols-4 gap-2">
              <button type="button" class="lf-lot-pill is-selected" data-page-qty="1">1 un</button>
              <button type="button" class="lf-lot-pill" data-page-qty="10">10 un</button>
              <button type="button" class="lf-lot-pill" data-page-qty="25">25 un</button>
              <button type="button" class="lf-lot-pill" data-page-qty="50">50 un</button>
            </div>

            <!-- CEP destacado para cálculo de frete -->
            <div style="margin-top: 16px; padding: 14px 16px; border: 2px solid #2563EB; border-radius: 12px; background: rgba(30, 123, 255, .06);">
              <span style="display: block; margin-bottom: 8px; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #2563EB;">Calcular frete e prazo</span>
              <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                <input type="text" class="lf-cep-input" placeholder="CEP" maxlength="9" style="flex: 1; min-width: 120px; height: 44px; padding: 0 12px; border: 1px solid #CBD5E1; border-radius: 8px; background: #FFFFFF; color: #0F172A; font-size: 15px; letter-spacing: .06em;">
                <button type="button" class="lf-cep-btn" style="height: 44px; padding: 0 18px; border: 0; border-radius: 8px; background: #2563EB; color: #FFFFFF; font-size: 13px; font-weight: 800; white-space: nowrap;">Calcular</button>
              </div>
              <div class="lf-cep-result" style="margin-top: 8px; font-size: 13px; color: #475569; min-height: 20px;"></div>
              <div class="lf-cep-options" style="margin-top: 8px; font-size: 12px; color: #64748B;">
                <span style="display: inline-flex; align-items: center; gap: 6px; margin-right: 12px;"><i style="width:6px;height:6px;border-radius:50%;background:#10B981;"></i> SuperFrete / Melhor Envio</span>
                <span style="display: inline-flex; align-items: center; gap: 6px;"><i style="width:6px;height:6px;border-radius:50%;background:#2563EB;"></i> Ônibus de excursão (Brás)</span>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button type="button" id="page-add-to-cart-btn" class="flex-1 min-h-[46px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm transition" {% if not p.has_stock %}disabled{% endif %}>
                {% if p.has_stock %}Adicionar ao Pedido (1 un){% else %}Esgotado{% endif %}
              </button>
              <button type="button" id="page-open-drawer-btn" class="min-h-[46px] px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition">
                Ver Meu Pedido
              </button>
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs text-slate-700">
            <h2 class="text-sm font-extrabold text-slate-900">Descrição e Logística</h2>
            <div>{% if p.description %}{{ p.description | raw }}{% else %}<p>Produto disponível para retirada na Loja L2099 (2º andar, Corredor D Azul — Rua São Caetano, 812, Brás) ou envio em ônibus de excursão por R$ 50,00 fixo.</p>{% endif %}</div>
          </div>
        </div>
      </div>
    </div>

    {% if s.show_related and related | length > 0 %}
      <div class="mt-8">
        <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 mb-4">Produtos relacionados</h2>
        <div class="lf-prod-grid">
          {% for item in related | take(4) %}
            {% include 'snippets/product-card.tpl' with { product: item } %}
          {% endfor %}
        </div>
      </div>
    {% endif %}
  </div>
</section>

{% schema %}
{
  "name": "Produto principal",
  "icon": "ProductIcon",
  "wrapper": "section",
  "class": "section section-product",
  "settings": [
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_trust",
      "label": "Exibir informações de loja",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_related",
      "label": "Exibir produtos relacionados",
      "default": true
    }
  ]
}
{% endschema %}
