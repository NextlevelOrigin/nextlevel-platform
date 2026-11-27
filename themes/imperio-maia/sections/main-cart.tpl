{% set s = section.settings %}
<section
  class="sn-cart-page sn-cart-page--vivid"
  data-cart-root
  data-free-from="{{ s.free_shipping_from | default(0) }}"
  data-whatsapp-url="{{ store.whatsapp_url | default('') }}"
  data-cart-url="{{ store.cart_url }}"
  data-clients="{{ s.clients_count | default('12.400') }}"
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
        <span class="sn-cart-kicker"><i aria-hidden="true"></i>Compra 100% segura · {{ s.clients_count | default('12.400') }} clientes felizes</span>
        <h1 class="sn-cart-title">Falta pouco para o seu brilho</h1>
        <p class="sn-cart-sub">Você escolheu peças que duram e marcam. Garanta as suas agora — o estoque é limitado e sua reserva expira em <b data-cart-reserve>10:00</b>.</p>
      </div>
      <div class="sn-cart-live" data-live-pulse data-base-viewers="{{ s.live_viewers | default(84) }}" data-base-buying="{{ s.live_buying | default(12) }}">
        <span class="sn-live-dot" aria-hidden="true"></span>
        <span><b data-live-viewers>{{ s.live_viewers | default(84) }}</b> na loja agora</span>
        <em aria-hidden="true">·</em>
        <span><b data-live-buying>{{ s.live_buying | default(12) }}</b> comprando</span>
      </div>
    </header>

    <div class="sn-cart-layout" data-cart-content hidden>
      <div class="sn-cart-main">
        <div class="sn-cart-ship" data-cart-ship hidden>
          <p data-cart-ship-text></p>
          <div class="sn-cart-ship-bar"><span data-cart-ship-fill></span></div>
        </div>

        <div class="sn-cart-scarcity"><span aria-hidden="true">🔥</span> <b>Alta procura:</b> estas peças estão entre as mais desejadas da campanha. As suas ficam reservadas por poucos minutos.</div>

        <div class="sn-cart-lines" data-cart-lines></div>

        <div class="sn-cart-bump">
          <div>
            <span class="sn-cart-bump-kicker">Complete seu look</span>
            <h3>Um brinco combina com tudo</h3>
            <p>Leve mais uma peça e desbloqueie o frete grátis acima de R$ 199.</p>
          </div>
          <a class="sn-btn sn-btn--primary" href="{{ store.url }}/catalog?category=brincos">Ver brincos</a>
        </div>

        <form class="sn-coupon" data-coupon-form>
          <div class="sn-coupon-head">
            <strong>Tem um cupom?</strong>
            <small>Ganhe mais desconto na sua primeira compra.</small>
          </div>
          <div class="sn-coupon-field">
            <input type="text" name="coupon" data-coupon-input placeholder="Digite seu cupom" autocomplete="off" aria-label="Cupom de desconto">
            <button type="submit" class="sn-coupon-apply">Aplicar</button>
          </div>
          <p class="sn-coupon-hint">Primeira compra? Use <b>PRIMEIRA10</b> e ganhe <b>10% off</b>.</p>
        </form>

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
        <div class="sn-cart-row sn-cart-row--discount" data-cart-discount-row hidden>
          <span>Cupom <b data-cart-coupon-code></b></span>
          <strong data-cart-discount>-R$ 0,00</strong>
        </div>
        <div class="sn-cart-row"><span>Frete</span><span data-cart-ship-label>Grátis acima de R$ 199</span></div>
        <div class="sn-cart-total"><span>Total</span><strong data-cart-total>R$ 0,00</strong></div>
        <p class="sn-cart-installments">ou em até 12x sem juros no cartão</p>

        <div class="sn-cart-checkout-wrap">
          <a class="sn-btn sn-btn--primary sn-btn--block sn-cart-checkout" href="{{ store.checkout_url }}" title="Checkout seguro com Mercado Pago" data-cart-checkout>Finalizar meu pedido com segurança</a>
          <p class="sn-cart-mp-copy">Pix aprovado na hora · Cartão em até 12x · Ambiente seguro <b>Mercado Pago</b><br><small>Confirmação por e-mail assim que o pagamento cair.</small></p>
          <div class="sn-cart-paybrand">
            <span class="sn-mp-mark" aria-hidden="true"><i></i></span>
            Checkout <b>mercado pago</b>
          </div>
        </div>

        <a class="sn-cart-save" data-cart-share href="#" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 12.5c.6 2.2 2.3 3.9 4.5 4.5l1.6-1.6 2.9 1.2-.6 2.5c-3.6.4-7.4-2-8.9-5.4l2.4-.7-1.9-.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          Salvar no meu WhatsApp
        </a>

        <div class="sn-cart-guarantee">
          <strong>Compra protegida Império Maia</strong>
          <ul>
            <li>7 dias para troca ou devolução</li>
            <li>Nota fiscal em todo pedido</li>
            <li>Embalagem especial para presente</li>
            <li>Atendimento humano no WhatsApp</li>
          </ul>
        </div>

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
          <p><b>{{ s.clients_count | default('12.400') }}</b> clientes já compraram aqui.<br><small>Compra 100% segura e com nota fiscal.</small></p>
        </div>

        <a class="sn-cart-continue" href="{{ store.url }}/catalog">Continuar comprando</a>
      </aside>
    </div>

    <div class="sn-cart-empty" data-cart-empty>
      <span class="sn-cart-empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </span>
      <h2>Sua sacola está vazia</h2>
      <p>Que tal começar pelas peças mais desejadas? Elas somem rápido.</p>
      <a class="sn-btn sn-btn--primary" href="{{ store.url }}/catalog">Ver coleção</a>
    </div>

    <noscript><p class="sn-cart-noscript">Ative o JavaScript para ver a sacola.</p></noscript>
  </div>
</section>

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
      "default": 19900
    },
    {
      "type": "setting",
      "setting_type": "text",
      "id": "clients_count",
      "label": "Clientes atendidos",
      "default": "12.400"
    },
    {
      "type": "setting",
      "setting_type": "number",
      "id": "live_viewers",
      "label": "Pessoas na loja agora",
      "default": 84
    },
    {
      "type": "setting",
      "setting_type": "number",
      "id": "live_buying",
      "label": "Pessoas comprando agora",
      "default": 12
    }
  ]
}
{% endschema %}
