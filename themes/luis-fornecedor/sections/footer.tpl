{% set s = section.settings %}
{% set b_name = settings.brand_name | default(store.name | default('Sua Loja')) %}
{% set b_tag = settings.brand_tagline | default('Atacado & Atacarejo') %}
{% set u_addr = settings.store_address | default(s.address_line | default('Atendimento comercial online e presencial')) %}
{% set u_hours = settings.store_hours | default('Segunda a sexta, das 8h às 16h') %}
{% set u_email = settings.store_email | default(store.email | default('')) %}
{% set u_phone = settings.store_phone | default(store.phone | default('')) %}
<footer class="bg-slate-950 text-slate-400 border-t border-slate-900 py-6 text-xs" data-section-id="{{ section.id }}" data-section-type="footer">
  <div class="lf-container flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
    <a href="#topo" class="lf-brand-lockup" aria-label="{{ b_name }} — Voltar ao topo">
      {% if settings.logo %}
        <img src="{{ settings.logo | image_url }}" alt="{{ b_name }}" class="lf-brand-custom-img">
      {% else %}
        <span class="w-9 h-9 rounded-xl bg-slate-900 border border-blue-800 text-sky-400 font-black text-sm inline-flex items-center justify-center">{{ b_name | slice(0, 2) | upper }}</span>
      {% endif %}
      <div class="lf-brand-wordmark">
        <span class="lf-brand-title">{{ b_name | upper }}</span>
        <span class="lf-brand-sub">{{ b_tag | upper }}</span>
      </div>
    </a>
    <div class="space-y-1">
      <div class="text-slate-300">{{ u_addr }} • {{ u_hours }}</div>
      {% if u_email or u_phone %}<div class="text-slate-500">{{ u_email }}{% if u_email and u_phone %} • {% endif %}{{ u_phone }}</div>{% endif %}
    </div>
  </div>
</footer>
