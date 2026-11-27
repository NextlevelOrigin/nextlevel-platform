{% set s = section.settings %}
<section class="sn-section sn-news-section" id="newsletter">
  <div class="sn-container">
    <div class="sn-news">
      <div class="sn-news-copy">
        <span class="sn-eyebrow">{{ s.eyebrow | default('Ofertas primeiro') }}</span>
        <h2 class="sn-news-title">{{ s.title | default('Receba as ofertas antes de todo mundo') }}</h2>
        <p>{{ s.text | default('Cadastre seu e-mail e receba novidades, reposições e condições especiais.') }}</p>
      </div>
      <form class="sn-news-form" data-newsletter novalidate>
        <div class="sn-news-row">
          <label class="sn-visually-hidden" for="newsletter-email">Seu e-mail</label>
          <input id="newsletter-email" type="email" name="email" placeholder="Seu melhor e-mail" required autocomplete="email">
          <button type="submit">{{ s.button_label | default('Quero receber') }}</button>
        </div>
        <p class="sn-news-msg" data-newsletter-msg hidden></p>
        <small class="sn-news-note">{{ s.note | default('Sem spam. Cancele quando quiser.') }}</small>
      </form>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Newsletter",
  "icon": "MailIcon",
  "wrapper": "section",
  "class": "section section-newsletter",
  "settings": [
    { "type": "setting", "setting_type": "text", "id": "eyebrow", "label": "Sobretítulo", "default": "Ofertas primeiro" },
    { "type": "setting", "setting_type": "text", "id": "title", "label": "Título", "default": "Receba as ofertas antes de todo mundo" },
    { "type": "setting", "setting_type": "textarea", "id": "text", "label": "Texto", "default": "Cadastre seu e-mail e receba novidades, reposições e condições especiais." },
    { "type": "setting", "setting_type": "text", "id": "button_label", "label": "Botão", "default": "Quero receber" },
    { "type": "setting", "setting_type": "text", "id": "note", "label": "Observação", "default": "Sem spam. Cancele quando quiser." }
  ]
}
{% endschema %}
