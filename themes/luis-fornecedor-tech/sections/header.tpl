{% set s = section.settings %}
{% set logo_text = s.logo_text | default(store.name) %}
{% set logo_image_url = s.logo_image | settings_image_url('large') %}
{% set announcement = s.announcement_text | default('Fornecedor 4.0 — lançamento 30.11') %}
{% set benefit_1 = s.benefit_1 | default('Envio para todo o Brasil') %}
{% set benefit_2 = s.benefit_2 | default('Pronta entrega') %}
{% set benefit_3 = s.benefit_3 | default('Atendimento humano') %}
{% set register_label = s.register_label | default('Cadastre-se') %}
{% set login_label = s.login_label | default('Fazer login') %}
{% set search_placeholder = s.search_placeholder | default('Buscar produtos, marcas e categorias') %}
{% set instagram = s.instagram_url | default(store.instagram) | default('#') %}
{% set facebook = s.facebook_url | default('#') %}
{% set youtube = s.youtube_url | default('#') %}
{% set tiktok = s.tiktok_url | default('#') %}
{% set nav_1_label = s.nav_1_label | default('Ofertas') %}
{% set nav_1_url = s.nav_1_url | default('/catalog') %}
{% set nav_2_label = s.nav_2_label | default('Atacado') %}
{% set nav_2_url = s.nav_2_url | default('#atacado-express') %}
{% set nav_3_label = s.nav_3_label | default('iPhone') %}
{% set nav_3_url = s.nav_3_url | default('#iphone') %}
{% set nav_4_label = s.nav_4_label | default('Despacho') %}
{% set nav_4_url = s.nav_4_url | default('#envio') %}
{% set nav_5_label = s.nav_5_label | default('Onde estamos') %}
{% set nav_5_url = s.nav_5_url | default('#localizacao') %}
{% set nav_base = '' %}
{% if template != 'home' %}{% set nav_base = store.url %}{% endif %}

<style>
  :root {
    --sn-top-start: {{ s.top_gradient_start | default('#05070D') }};
    --sn-top-center: {{ s.top_gradient_center | default('#081226') }};
    --sn-top-end: {{ s.top_gradient_end | default('#0B1B3A') }};
    --sn-top-text: {{ s.top_text_color | default('#FFFFFF') }};
    --sn-announcement-bg: {{ s.announcement_background | default('#05070D') }};
    --sn-announcement-text: {{ s.announcement_text_color | default('#EAF2FF') }};
  }
</style>

<div class="sn-header2" data-header2>
  <div class="sn-header2-glow" aria-hidden="true"></div>

  {% if s.show_announcement | default(true) %}
    <div class="sn-ticker">
      <div class="sn-container sn-ticker-inner">
        <span class="sn-ticker-live"><i aria-hidden="true"></i><b>AGORA</b></span>
        <div class="sn-ticker-viewport">
          <div class="sn-ticker-track">
            <span>{{ announcement }}</span><i></i>
            {% if s.show_utility_bar | default(true) %}
              <span>{{ benefit_1 }}</span><i></i><span>{{ benefit_2 }}</span><i></i><span>{{ benefit_3 }}</span><i></i>
            {% endif %}
            <span aria-hidden="true">{{ announcement }}</span><i aria-hidden="true"></i>
            {% if s.show_utility_bar | default(true) %}
              <span aria-hidden="true">{{ benefit_1 }}</span><i aria-hidden="true"></i><span aria-hidden="true">{{ benefit_2 }}</span><i aria-hidden="true"></i><span aria-hidden="true">{{ benefit_3 }}</span><i aria-hidden="true"></i>
            {% endif %}
          </div>
        </div>
      </div>
    </div>
  {% endif %}

  <div class="sn-container">
    <div class="sn-command">
      <a class="sn-logo" href="{{ store.url }}" aria-label="{{ store.name }}">
        {% if logo_image_url %}
          <img class="sn-logo-img" src="{{ logo_image_url }}" alt="{{ store.name }}" width="300" height="132">
        {% elseif store.logo %}
          <img class="sn-logo-img sn-logo-img--store" src="{{ store.logo }}" alt="{{ store.name }}">
        {% else %}
          <span class="sn-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M7 5h5v14a4 4 0 0 0 8 0V5h5v14a9 9 0 0 1-18 0V5Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 5v6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
          </span>
          <span class="sn-logo-text">{{ logo_text }}</span>
        {% endif %}
      </a>

      <nav class="sn-nav2" aria-label="Navegação principal">
        <button class="sn-nav2-explore" type="button" data-nav-open aria-controls="sn-nav" aria-expanded="false">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/></svg>
          <span>Explorar</span>
        </button>
        <a class="sn-nav2-link" href="{{ nav_base }}{{ nav_1_url }}">{{ nav_1_label }}</a>
        <a class="sn-nav2-link" href="{{ nav_base }}{{ nav_2_url }}">{{ nav_2_label }}</a>
        <a class="sn-nav2-link" href="{{ nav_base }}{{ nav_3_url }}">{{ nav_3_label }}</a>
        <a class="sn-nav2-link" href="{{ nav_base }}{{ nav_4_url }}">{{ nav_4_label }}</a>
        <a class="sn-nav2-link" href="{{ nav_base }}{{ nav_5_url }}">{{ nav_5_label }}</a>
      </nav>

      <div class="sn-actions2">
        <a class="sn-account2" href="{{ store.customer_login_url }}">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 20c.6-3.4 3.7-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          <span>{{ register_label }}<em>|</em>{{ login_label }}</span>
        </a>
        <a class="sn-cart2" href="{{ store.cart_url }}" aria-label="{{ 'header.cart' | t }}">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          <span class="sn-cart-badge">{{ cart.items_count | default(0) }}</span>
        </a>
        <button class="sn-menu2" type="button" data-nav-open aria-controls="sn-nav" aria-expanded="false" aria-label="Abrir menu">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </div>

  <div class="sn-header2-progress" aria-hidden="true"><span data-header-progress></span></div>
</div>

  {% if s.show_brand_nav | default(true) %}
    <div class="sn-nav" id="sn-nav" data-nav aria-hidden="true">
      <div class="sn-nav-backdrop" data-nav-close></div>
      <aside class="sn-nav-panel" role="dialog" aria-modal="true" aria-label="Explorar categorias">
        <div class="sn-nav-head">
          <span class="sn-nav-eyebrow">Navegação</span>
          <button class="sn-nav-close" type="button" data-nav-close aria-label="Fechar menu">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
          </button>
        </div>

        <a class="sn-nav-brand" href="{{ store.url }}">
          {% if logo_image_url %}
            <img src="{{ logo_image_url }}" alt="{{ store.name }}" width="300" height="132">
          {% elseif store.logo %}
            <img class="sn-nav-brand-store" src="{{ store.logo }}" alt="{{ store.name }}">
          {% else %}
            <span>{{ logo_text }}</span>
          {% endif %}
        </a>

        <form class="sn-nav-search" action="{{ store.url }}/catalog" method="get" role="search">
          <input type="search" name="q" placeholder="{{ search_placeholder }}" aria-label="{{ search_placeholder }}">
          <button type="submit" aria-label="{{ search_placeholder }}">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"></circle><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
          </button>
        </form>

        {% if section.blocks | length > 0 %}
          <div class="sn-nav-section">
            <span class="sn-nav-label">Categorias principais</span>
            <div class="sn-nav-grid">
              {% for block in section.blocks %}
                {% set b = block.settings %}
                {% set nav_url = b.url | default('#') %}
                {% if nav_url and nav_url != '#' and not (nav_url | is_external) %}
                  {% set nav_url = store.url ~ nav_url %}
                {% endif %}
                <a class="sn-nav-link" href="{{ nav_url }}">
                  <span>{{ b.label }}</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9.5 5 7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                </a>
              {% endfor %}
            </div>
            <select class="sn-cat-select" onchange="if(this.value)location.href=this.value" aria-label="Escolher categoria">
              <option value="" disabled selected>Escolher categoria</option>
              {% for block in section.blocks %}
                {% set b = block.settings %}
                {% set nav_url = b.url | default('#') %}
                {% if nav_url and nav_url != '#' and not (nav_url | is_external) %}
                  {% set nav_url = store.url ~ nav_url %}
                {% endif %}
                <option value="{{ nav_url }}">{{ b.label }}</option>
              {% endfor %}
            </select>
          </div>
        {% endif %}

        <div class="sn-nav-section">
          <span class="sn-nav-label">Atalhos</span>
          <div class="sn-nav-shortcuts">
            <a class="sn-nav-shortcut sn-nav-shortcut--primary" href="{{ store.url }}/catalog" data-nav-close>Ofertas do dia</a>
            <a class="sn-nav-shortcut" href="{{ nav_base }}#atacado-express" data-nav-close>Atacado Express</a>
            <a class="sn-nav-shortcut" href="{{ nav_base }}#iphone" data-nav-close>iPhone</a>
            <a class="sn-nav-shortcut" href="{{ nav_base }}#envio" data-nav-close>Despacho Express</a>
            <a class="sn-nav-shortcut" href="{{ store.url }}/catalog?sort=featured" data-nav-close>Mais vendidos</a>
            <a class="sn-nav-shortcut" href="{{ nav_base }}#localizacao" data-nav-close>Onde estamos</a>
            <a class="sn-nav-shortcut" href="{{ store.customer_login_url }}" data-nav-close>Minha conta</a>
          </div>
        </div>

        <div class="sn-nav-social">
          <a class="sn-social" href="{{ instagram }}" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.7"></rect><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"></circle><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"></circle></svg></a>
          <a class="sn-social" href="{{ facebook }}" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.7.2-1.1 1.2-1.1h1.4V3.1c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2H9v2.9h2.2V21H14v-9.6h2.2l.3-2.9H14Z"/></svg></a>
          <a class="sn-social" href="{{ youtube }}" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2c-.2-.9-.9-1.6-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.6 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z"/></svg></a>
          <a class="sn-social" href="{{ tiktok }}" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.4 2.1 1.8 3.5 3.9 3.8v2.8c-1.4.1-2.7-.3-3.9-1.1v5.6c0 3.4-2.3 5.8-5.6 5.8-3 0-5.3-2.1-5.3-5 0-2.9 2.3-5.1 5.2-5.1.3 0 .6 0 .9.1v3c-.3-.1-.6-.2-.9-.2-1.3 0-2.3 1-2.3 2.2 0 1.3 1 2.2 2.3 2.2 1.4 0 2.4-1 2.4-2.6V3h3.3Z"/></svg></a>
        </div>
      </aside>
    </div>
  {% endif %}
</div>

{% schema %}
{
  "name": "t:names.header",
  "icon": "HeaderIcon",
  "wrapper": "header",
  "class": "section section-header",
  "blocks": [
    {
      "type": "brand-link"
    }
  ],
  "settings": [
    {
      "type": "header",
      "content": "t:content.top_colors"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "top_gradient_start",
      "label": "t:settings.top_gradient_start",
      "default": "#05070D"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "top_gradient_center",
      "label": "t:settings.top_gradient_center",
      "default": "#081226"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "top_gradient_end",
      "label": "t:settings.top_gradient_end",
      "default": "#0B1B3A"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "top_text_color",
      "label": "t:settings.top_text_color",
      "default": "#FFFFFF"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "announcement_background",
      "label": "t:settings.announcement_background",
      "default": "#05070D"
    },
    {
      "type": "setting",
      "setting_type": "color",
      "id": "announcement_text_color",
      "label": "t:settings.announcement_text_color",
      "default": "#EAF2FF"
    },
    {
      "type": "header",
      "content": "t:content.header_content"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "announcement_text",
      "label": "t:settings.announcement_text",
      "default": "Fornecedor 4.0 — lançamento 30.11"
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_announcement",
      "label": "t:settings.show_announcement",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_utility_bar",
      "label": "t:settings.show_utility_bar",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "benefit_1",
      "label": "t:settings.benefit_1",
      "default": "Envio para todo o Brasil"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "benefit_2",
      "label": "t:settings.benefit_2",
      "default": "Pronta entrega"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "benefit_3",
      "label": "t:settings.benefit_3",
      "default": "Atendimento especializado"
    },
    {
      "type": "setting",
      "setting_type": "image_picker",
      "id": "logo_image",
      "label": "t:settings.logo_image"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "logo_text",
      "label": "t:settings.logo_text",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "search_placeholder",
      "label": "t:settings.search_placeholder",
      "default": "Buscar produtos, marcas e categorias"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "register_label",
      "label": "t:settings.register_label",
      "default": "Cadastre-se"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "login_label",
      "label": "t:settings.login_label",
      "default": "Fazer login"
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_brand_nav",
      "label": "t:settings.show_brand_nav",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "instagram_url",
      "label": "t:settings.instagram_url",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "facebook_url",
      "label": "t:settings.facebook_url",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "youtube_url",
      "label": "t:settings.youtube_url",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "tiktok_url",
      "label": "t:settings.tiktok_url",
      "default": ""
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_1_label",
      "label": "Link 1 · texto",
      "default": "Ofertas"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_1_url",
      "label": "Link 1 · destino",
      "default": "/catalog"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_2_label",
      "label": "Link 2 · texto",
      "default": "Atacado"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_2_url",
      "label": "Link 2 · destino",
      "default": "#atacado-express"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_3_label",
      "label": "Link 3 · texto",
      "default": "iPhone"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_3_url",
      "label": "Link 3 · destino",
      "default": "#iphone"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_4_label",
      "label": "Link 4 · texto",
      "default": "Despacho"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_4_url",
      "label": "Link 4 · destino",
      "default": "#envio"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_5_label",
      "label": "Link 5 · texto",
      "default": "Onde estamos"
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "nav_5_url",
      "label": "Link 5 · destino",
      "default": "#localizacao"
    }
  ]
}
{% endschema %}
