{% set s = section.settings %}
<!-- SEARCH FILTER STATUS BANNER -->
<div id="search-status-bar" class="hidden bg-white border-b border-slate-200 py-2.5">
  <div class="lf-container flex items-center justify-between gap-2 text-xs">
    <span id="search-status-text" class="font-semibold text-slate-700"></span>
    <button type="button" id="clear-search-btn" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-800">Limpar busca</button>
  </div>
</div>

<!-- ALL 6 DEPARTMENTS CONTAINER (LIGHT THEME) -->
<div id="departments-container" class="bg-slate-50 text-slate-900">
  <section class="lf-dept-section" id="dept-arabes">
    <div class="lf-container">
      <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Departamento</div>
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">Perfumes Árabes</h2>
      <p class="text-xs text-slate-600 mt-0.5">Perfumes Árabes 1 Linha, Originais, 30ml e Miniaturas 25ml com alto giro nas festas.</p>
    </div>
    <div id="dept-arabes-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
  <section class="lf-dept-section" id="dept-cremes">
    <div class="lf-container">
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Cremes &amp; Hidratantes</h2>
    </div>
    <div id="dept-cremes-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
  <section class="lf-dept-section" id="dept-bodysplash">
    <div class="lf-container">
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Bodysplash</h2>
    </div>
    <div id="dept-bodysplash-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
  <section class="lf-dept-section" id="dept-smartwatches">
    <div class="lf-container">
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Smartwatches &amp; Relógios</h2>
    </div>
    <div id="dept-smartwatches-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
  <section class="lf-dept-section" id="dept-eletronicos">
    <div class="lf-container">
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Eletrônicos, Áudio &amp; Energia</h2>
    </div>
    <div id="dept-eletronicos-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
  <section class="lf-dept-section" id="dept-utilidades">
    <div class="lf-container">
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Variedades &amp; Presentes</h2>
    </div>
    <div id="dept-utilidades-products" class="lf-prod-grid lf-container mt-4"></div>
  </section>
</div>

{% schema %}
{
  "name": "t:names.catalog-departments",
  "icon": "GridIcon",
  "wrapper": "div",
  "class": "section section-catalog-departments",
  "settings": [
    {
      "type": "setting",
      "setting_type": "text",
      "id": "quick_note",
      "label": "Aviso de atalhos",
      "default": "10, 25 ou 50 un agilizam a quantidade (sem desconto adicional)"
    }
  ]
}
{% endschema %}
