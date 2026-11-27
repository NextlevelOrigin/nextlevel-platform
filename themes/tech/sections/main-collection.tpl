{% set s = section.settings %}
{% set items = products | default(collections.primary.products) %}
<section class="sn-collection" id="catalogo">
  <div class="sn-container">
    <nav class="sn-breadcrumb" aria-label="Você está aqui">
      <a href="{{ store.url }}">Início</a>
      <span aria-hidden="true">/</span>
      <span>{{ title }}</span>
    </nav>

    <header class="sn-collection-head">
      <div>
        <h1 class="sn-collection-title">{{ title }}</h1>
        <p class="sn-collection-count">{{ items | length }} produtos</p>
      </div>
      <form class="sn-sort" method="get">
        {% if category %}<input type="hidden" name="category" value="{{ category }}">{% endif %}
        {% if query %}<input type="hidden" name="q" value="{{ query }}">{% endif %}
        <label for="sn-sort">Ordenar por</label>
        <select id="sn-sort" name="sort" onchange="this.form.submit()">
          <option value="">Destaques</option>
          <option value="price-asc" {% if sort == 'price-asc' %}selected{% endif %}>Menor preço</option>
          <option value="price-desc" {% if sort == 'price-desc' %}selected{% endif %}>Maior preço</option>
          <option value="name" {% if sort == 'name' %}selected{% endif %}>Nome</option>
          <option value="newest" {% if sort == 'newest' %}selected{% endif %}>Mais recentes</option>
        </select>
      </form>
    </header>

    {% if items | length > 0 %}
      <div class="sn-product-grid">
        {% for product in items %}
          {% include 'snippets/product-card.tpl' with { product: product } %}
        {% endfor %}
      </div>
    {% else %}
      <div class="sn-empty">
        <h2>Nenhum produto encontrado</h2>
        <p>Tente outra busca ou navegue pelas categorias.</p>
        <div class="sn-empty-cats">
          {% for category_item in categories %}
            <a class="sn-chip" href="{{ store.url }}/catalog?category={{ category_item.slug }}">{{ category_item.name }}</a>
          {% endfor %}
        </div>
      </div>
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
