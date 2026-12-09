{% set s = section.settings %}
{% set items = products | default(collections.primary.products) %}
<section class="py-8 bg-slate-50 text-slate-900 min-h-[70vh]" id="catalogo">
  <div class="lf-container">
    <nav class="flex items-center gap-2 text-xs text-slate-500 mb-4" aria-label="Você está aqui">
      <a href="{{ store.url }}" class="hover:text-slate-900 font-semibold">Início</a>
      <span aria-hidden="true">/</span>
      <span class="text-slate-900 font-bold">{{ title | default('Catálogo') }}</span>
    </nav>

    <header class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Catálogo Atacado &amp; Atacarejo</div>
        <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">{{ title | default('Catálogo') }}</h1>
        <p class="text-xs text-slate-600 mt-0.5">{{ items | length }} produtos cadastrados</p>
      </div>
      <form class="flex items-center gap-2" method="get">
        {% if category %}<input type="hidden" name="category" value="{{ category }}">{% endif %}
        {% if query %}<input type="hidden" name="q" value="{{ query }}">{% endif %}
        <label for="lf-sort" class="text-xs font-bold text-slate-700">Ordenar por</label>
        <select id="lf-sort" name="sort" onchange="this.form.submit()" class="h-9 px-3 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800">
          <option value="">Destaques</option>
          <option value="price-asc" {% if sort == 'price-asc' %}selected{% endif %}>Menor preço</option>
          <option value="price-desc" {% if sort == 'price-desc' %}selected{% endif %}>Maior preço</option>
          <option value="name" {% if sort == 'name' %}selected{% endif %}>Nome</option>
          <option value="newest" {% if sort == 'newest' %}selected{% endif %}>Mais recentes</option>
        </select>
      </form>
    </header>

    {% if items | length > 0 %}
      <div class="lf-prod-grid">
        {% for product in items %}
          {% include 'snippets/product-card.tpl' with { product: product } %}
        {% endfor %}
      </div>
    {% else %}
      <!-- Fallback completo para o catálogo de referência quando a loja ainda não tem produtos no banco -->
      <div id="departments-container" class="bg-slate-50 text-slate-900"></div>
    {% endif %}
  </div>
</section>

{% schema %}
{
  "name": "Coleção / busca",
  "icon": "GridIcon",
  "wrapper": "section",
  "class": "section section-collection",
  "settings": []
}
{% endschema %}
