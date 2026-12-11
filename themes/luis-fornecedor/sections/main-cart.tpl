{% set s = section.settings %}
<section class="py-8 bg-slate-50 text-slate-900 min-h-[70vh]" id="lf-cart-page-root">
  <div class="lf-container">
    <nav class="flex items-center gap-2 text-xs text-slate-500 mb-4" aria-label="Você está aqui">
      <a href="{{ store.url }}" class="hover:text-slate-900 font-semibold">Início</a>
      <span aria-hidden="true">/</span>
      <span class="text-slate-900 font-bold">Meu Pedido</span>
    </nav>

    <div class="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-7">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Luis Fornecedor • Loja L2099</div>
          <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">Resumo do Pedido Atacado</h1>
          <p class="text-xs leading-relaxed text-slate-600 mt-1">Pedido mínimo R$ 500,00 • Ônibus de excursão fixo R$ 50,00 ou retirada na Loja L2099 (Brás - SP).</p>
          <p class="text-xs leading-relaxed text-slate-600 mt-1">Enviar pelo WhatsApp é uma solicitação, não uma cobrança. Frete, prazo e total final serão confirmados para você aprovar antes do pagamento.</p>
        </div>
        <a href="{{ store.url }}" class="min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center transition">
          Voltar ao Catálogo
        </a>
      </div>

      <div id="lf-cart-page-mount"></div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Carrinho",
  "icon": "CartIcon",
  "wrapper": "section",
  "class": "section section-cart",
  "settings": [
    {
      "type": "setting",
      "setting_type": "number",
      "id": "min_order_cents",
      "label": "Pedido mínimo (centavos)",
      "default": 50000
    },
    {
      "type": "setting",
      "setting_type": "number",
      "id": "excursion_fee_cents",
      "label": "Taxa ônibus de excursão (centavos)",
      "default": 5000
    }
  ]
}
{% endschema %}
