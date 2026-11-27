{% set s = section.settings %}
<section
  class="sn-cart-page sn-cart-page--vivid"
  data-cart-root
  data-free-from="{{ s.free_shipping_from | default(0) }}"
  data-whatsapp-url="{{ store.whatsapp_url | default('') }}"
  data-cart-url="{{ store.cart_url }}"
  data-clients="{{ s.clients_count | default('19.130') }}"
>
  <div class="sn-cart-ambient" aria-hidden="true"></div>
  <div class="sn-container">
    <nav class="sn-breadcrumb sn-breadcrumb--dark" aria-label="Você está aqui">
      <a href="{{ store.url }}">Início</a>
      <span aria-hidden="true">/</span>
      <span>Sacola</span>
    </nav>

    <header class="sn-cart-head">
      <div>
        <span class="sn-cart-kicker"><i aria-hidden="true"></i>Sacola segura · {{ s.clients_count | default('19.130') }} clientes</span>
        <h1 class="sn-cart-title">Sua sacola</h1>
        <p class="sn-cart-sub">Revise os itens, salve no seu WhatsApp e finalize quando quiser.</p>
      </div>
      <div class="sn-cart-live" data-live-pulse data-base-viewers="{{ s.live_viewers | default(128) }}" data-base-buying="{{ s.live_buying | default(37) }}">
        <span class="sn-live-dot" aria-hidden="true"></span>
        <span><b data-live-viewers>{{ s.live_viewers | default(128) }}</b> na loja agora</span>
        <em aria-hidden="true">·</em>
        <span><b data-live-buying>{{ s.live_buying | default(37) }}</b> comprando</span>
      </div>
    </header>

    <div class="sn-cart-layout" data-cart-content hidden>
      <div class="sn-cart-main">
        <div class="sn-cart-ship" data-cart-ship hidden>
          <p data-cart-ship-text></p>
          <div class="sn-cart-ship-bar"><span data-cart-ship-fill></span></div>
        </div>
        <div class="sn-cart-lines" data-cart-lines></div>

        <div class="sn-cart-reassure">
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.6"/></svg>Compra protegida</span>
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6"/></svg>Ambiente SSL 256 bits</span>
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>Nota fiscal em todo pedido</span>
        </div>
      </div>

      <aside class="sn-cart-summary">
        <div class="sn-cart-summary-head">
          <h2>Resumo</h2>
          <span class="sn-cart-secure-chip"><i aria-hidden="true"></i>Seguro</span>
        </div>
        <div class="sn-cart-row"><span>Subtotal</span><strong data-cart-subtotal>R$ 0,00</strong></div>
        <div class="sn-cart-row"><span>Frete</span><span>Calculado no atendimento</span></div>
        <div class="sn-cart-total"><span>Total</span><strong data-cart-total>R$ 0,00</strong></div>

        <div class="sn-cart-checkout-wrap">
          <a class="sn-btn sn-btn--primary sn-btn--block sn-cart-checkout" href="{{ store.checkout_url }}" title="Checkout seguro com Mercado Pago" data-cart-checkout{% if not store.mp_configured %} data-disabled{% endif %}>Finalizar compra</a>
          {% if store.mp_configured %}
          <div class="sn-cart-paybrand">
            <span class="sn-mp-mark" aria-hidden="true"><i></i></span>
            Checkout <b>mercado pago</b>
          </div>
          <p class="sn-cart-mp-copy">Finalize em segundos com sua conta Mercado Pago ou Pix.<br><small>Ambiente seguro com processamento via Mercado Pago.<br>Confirmação por e-mail assim que o pagamento cair.</small></p>
          {% else %}
          <div class="sn-cart-paybrand">
            <span class="sn-mp-mark" aria-hidden="true"><i></i></span>
            Checkout <b>em breve</b>
          </div>
          <p class="sn-cart-mp-copy">Finalize em segundos com sua conta Mercado Pago ou Pix.<br><small>Ambiente seguro com processamento via Mercado Pago.<br>Confirmação por e-mail assim que o pagamento cair.</small></p>
          {% endif %}
        </div>

        <a class="sn-cart-save" data-cart-share href="#" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 12.5c.6 2.2 2.3 3.9 4.5 4.5l1.6-1.6 2.9 1.2-.6 2.5c-3.6.4-7.4-2-8.9-5.4l2.4-.7-1.9-.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          Salvar no meu WhatsApp
        </a>

        <div class="sn-cart-seals">
          <span class="sn-cart-seal">
            <span class="sn-mp-mark sn-mp-mark--lg" aria-hidden="true"><i></i></span>
            <small>Pagamento<br>Mercado Pago</small>
          </span>
          <span class="sn-cart-seal">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.6"/></svg>
            <small>Site<br>seguro</small>
          </span>
          <span class="sn-cart-seal">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6"/></svg>
            <small>SSL<br>256 bits</small>
          </span>
          <span class="sn-cart-seal">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6"/><path d="m8.5 12 2.3 2.3 4.7-4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <small>Troca<br>em 7 dias</small>
          </span>
        </div>

        <div class="sn-cart-social">
          <span class="sn-cart-avatars" aria-hidden="true"><i>A</i><i>M</i><i>J</i><i>+</i></span>
          <p><b>{{ s.clients_count | default('19.130') }}</b> clientes já compraram aqui.<br><small>Compra 100% segura e com nota fiscal.</small></p>
        </div>

        <a class="sn-cart-continue" href="{{ store.url }}/catalog">Continuar comprando</a>
      </aside>
    </div>

    <div class="sn-cart-empty" data-cart-empty>
      <span class="sn-cart-empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </span>
      <h2>Sua sacola está vazia</h2>
      <p>Explore as ofertas e monte sua sacola. Ela fica salva neste dispositivo.</p>
      <a class="sn-btn sn-btn--primary" href="{{ store.url }}/catalog">Ver produtos</a>
    </div>

    <noscript><p class="sn-cart-noscript">Ative o JavaScript para ver a sacola.</p></noscript>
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
      "id": "free_shipping_from",
      "label": "Frete grátis a partir de (centavos)",
      "default": 0
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "clients_count",
      "label": "Clientes atendidos",
      "default": "19.130"
    },
    {
      "type": "setting",
      "setting_type": "number",
      "id": "live_viewers",
      "label": "Pessoas na loja agora",
      "default": 128
    },
    {
      "type": "setting",
      "setting_type": "number",
      "id": "live_buying",
      "label": "Pessoas comprando agora",
      "default": 37
    }
  ]
}

<!-- Modal de lead: salvar sacola no WhatsApp -->
<div class="sn-wa-modal" data-wa-modal hidden>
  <div class="sn-wa-modal-card">
    <button type="button" class="sn-wa-modal-close" data-wa-modal-close aria-label="Fechar">×</button>
    <h3>Falar no WhatsApp</h3>
    <p class="sn-wa-modal-sub">Cole o resumo da sua sacola no WhatsApp do time para retomar depois.</p>
    <form data-wa-form>
      <label class="sn-wa-field">
        <span>Seu nome</span>
        <input type="text" name="wa-name" required placeholder="Seu nome" autocomplete="name" />
      </label>
      <label class="sn-wa-field">
        <span>Seu número de WhatsApp (com DDD)</span>
        <input type="tel" name="wa-phone" required inputmode="tel" placeholder="Ex.: 11999998888" autocomplete="tel" />
      </label>
      <button type="submit" class="sn-btn sn-btn--primary sn-btn--block">Salvar no WhatsApp</button>
    </form>
  </div>
</div>
{% endschema %}
