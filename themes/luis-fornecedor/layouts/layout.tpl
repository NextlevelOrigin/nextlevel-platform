<!DOCTYPE html>
<html lang="{{ html_lang | default('pt-BR') }}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <link rel="icon" href="data:,">
    {% set brand_title = settings.brand_name | default(store.name) | default('Luis Fornecedor') %}
    {% if template == 'home' %}
      <title>{{ brand_title }} — Atacado &amp; Atacarejo • Loja L2099 (Brás - SP)</title>
    {% else %}
      <title>{{ page_title }} — {{ brand_title }}</title>
    {% endif %}

    {% set default_description = 'Luis Fornecedor — Atacado e atacarejo no Brás (Loja L2099, 2º andar, Corredor D Azul, Circuito de Compras — Rua São Caetano, 812). Perfumes Árabes, Cremes, Bodysplash, Smartwatches e Eletrônicos.' %}
    {% set page_description = store.description | default(default_description) %}
    <meta name="description" content="{{ page_description }}">
    <meta name="theme-color" content="#0B0F17">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="{{ store.name }}">
    <meta property="og:title" content="{{ page_title | default(brand_title) }}">
    <meta property="og:description" content="{{ page_description }}">
    <meta property="og:url" content="{{ store.url }}">
    {% if store.logo %}
      <meta property="og:image" content="{{ store.logo }}">
    {% endif %}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ page_title | default(brand_title) }}">
    <meta name="twitter:description" content="{{ page_description }}">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

    <style>
      {% include 'layouts/resources/style-tokens.tpl' %}
    </style>

    <link rel="stylesheet" href="{{ 'css/style-utilities.css' | static_url }}">
    <link rel="stylesheet" href="{{ 'css/style-critical.css' | static_url }}">
    <link rel="stylesheet" href="{{ 'css/style-async.css' | static_url }}" media="print" onload="this.media='all'">

    {% if settings.custom_css %}
      <style id="custom-theme-css">{{ settings.custom_css | raw }}</style>
    {% endif %}

    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Store",
        "name": {{ store.name | json_encode | raw }},
        "url": {{ store.url | json_encode | raw }},
        "description": {{ page_description | json_encode | raw }}{% if store.logo %},
        "logo": {{ store.logo | json_encode | raw }}{% endif %}{% if store.whatsapp %},
        "telephone": {{ store.whatsapp | json_encode | raw }}{% endif %}{% if store.instagram %},
        "sameAs": [{{ store.instagram | json_encode | raw }}]{% endif %}
      }
    </script>
  </head>

  <body class="template-{{ template | replace('.', '-') }}" data-store-slug="{{ store.slug }}">
    {% if template != 'password' %}
      <header class="lf-header" id="site-header">
        {% layout_template 'header' %}
      </header>
    {% endif %}

    <main id="topo" class="main-content" role="main">
      {{ page_template_content }}
    </main>

    {% if template != 'password' %}
      {% layout_template 'footer' %}
      {% include 'snippets/mobile-nav.tpl' %}
    {% endif %}

    <script>
      window.LF_STORE_DATA = {
        slug: {{ store.slug | json_encode | raw }},
        template: {{ template | default('home') | json_encode | raw }},
        storeName: {{ store.name | json_encode | raw }},
        storeUrl: {{ store.url | json_encode | raw }},
        logoUrl: {{ store.logo | default('') | json_encode | raw }},
        tagline: {{ settings.brand_tagline | default('LOJA L2099 • BRÁS SP') | json_encode | raw }},
        whatsapp: {{ store.whatsapp | default('5511941633552') | json_encode | raw }},
        email: {{ store.email | default('contato@luisfornecedor.com.br') | json_encode | raw }},
        address: {{ store.address | default('Circuito de Compras — Rua São Caetano, 812, Brás, São Paulo - SP') | json_encode | raw }},
        cartUrl: {{ store.cart_url | json_encode | raw }},
        checkoutUrl: {{ store.checkout_url | json_encode | raw }},
        minOrderCents: {{ store.min_order_cents | json_encode | raw }},
        mpConfigured: {{ store.mp_configured | json_encode | raw }},
        hero: {{ store.hero | json_encode | raw }},
        currency: "BRL",
        categories: {{ categories | default([]) | json_encode | raw }},
        products: {{ products | default([]) | json_encode | raw }}
      };
      window.SN_STORE = {
        slug: {{ store.slug | json_encode | raw }},
        currency: "BRL",
        whatsapp: {{ store.whatsapp | json_encode | raw }}
      };
    </script>
    <script src="{{ 'js/store.js' | static_url }}"></script>
  </body>
</html>
