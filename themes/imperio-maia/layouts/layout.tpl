<!DOCTYPE html>
<html lang="{{ html_lang }}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <link rel="icon" href="data:,">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Muli:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <title>{{ page_title }}</title>

    {% set default_description = store.name ~ ' — semi joias com brilho de joia para todo o Brasil.' %}
    {% set page_description = store.description | default(default_description) %}
    <meta name="description" content="{{ page_description }}">
    <meta name="theme-color" content="#1E1511">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="{{ store.name }}">
    <meta property="og:title" content="{{ page_title }}">
    <meta property="og:description" content="{{ page_description }}">
    <meta property="og:url" content="{{ store.url }}">
    {% if store.logo %}
      <meta property="og:image" content="{{ store.logo }}">
    {% endif %}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ page_title }}">
    <meta name="twitter:description" content="{{ page_description }}">

    <style>
      {% include 'layouts/resources/style-tokens.tpl' %}
    </style>

    <link rel="stylesheet" href="{{ 'css/style-critical.css' | static_url }}">
    <style>{{ 'css/style-utilities.css' | static_url | static_inline }}</style>
    <link rel="stylesheet" href="{{ 'css/style-async.css' | static_url }}" media="print" onload="this.media='all'">
    <link rel="stylesheet" href="{{ 'css/style-imperio.css?v=2' | static_url }}">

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
    <div class="sn-boot" data-boot aria-hidden="true">
      <div class="sn-boot-inner">
        <span class="sn-boot-mark">
          {% if store.logo %}
            <img src="{{ store.logo }}" alt="" width="54" height="54">
          {% else %}
            <svg viewBox="0 0 32 32" fill="none"><path d="M7 5h5v14a4 4 0 0 0 8 0V5h5v14a9 9 0 0 1-18 0V5Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 5v6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
          {% endif %}
        </span>
        <span class="sn-boot-word">{{ store.name }}</span>
        <span class="sn-boot-track"><span></span></span>
        <small>{{ settings.boot_label | default('Preparando suas joias') }}</small>
      </div>
    </div>
    <noscript><style>.sn-boot { display: none !important; }</style></noscript>
    <script>(function(){var b=document.querySelector('[data-boot]');if(b){function h(){b.classList.add('is-done');setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b);},350);}if(document.readyState==='complete')h();else document.addEventListener('DOMContentLoaded',h,{once:true});setTimeout(h,1200);}})();</script>
    {% if template != 'password' %}
      <header class="site-header js-header">
        {% layout_template 'header' %}
      </header>
    {% endif %}

    <main id="MainContent" class="main-content" role="main">
      {{ page_template_content }}
    </main>

    {% if template != 'password' %}
      {% layout_template 'footer' %}
      {% include 'snippets/whatsapp-float.tpl' %}
      {% include 'snippets/mobile-dock.tpl' %}
    {% endif %}

    <script>
      window.SN_STORE = {
        slug: {{ store.slug | json_encode | raw }},
        currency: "BRL",
        whatsapp: {{ store.whatsapp | json_encode | raw }}
      };
    </script>
    <script src="{{ 'js/store.js' | static_url }}"></script>
  </body>
</html>
