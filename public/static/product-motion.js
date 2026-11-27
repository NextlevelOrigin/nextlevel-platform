/* NextLevel — injeta cenas animadas por produto (home + páginas) */
(function () {
  'use strict';

  var SCENES = {
    sites:
      '<div class="pm-frame">' +
        '<div class="pm-dots"><i></i><i></i><i></i></div>' +
        '<div class="pm-line l1"></div>' +
        '<div class="pm-line l2"></div>' +
        '<div class="pm-line l3"></div>' +
        '<div class="pm-cursor"></div>' +
      '</div>',

    loja:
      '<div class="pm-shelf">' +
        '<div class="pm-prod h1"></div>' +
        '<div class="pm-prod h2"></div>' +
        '<div class="pm-prod h3"></div>' +
      '</div>' +
      '<div class="pm-bag"></div>',

    business:
      '<div class="pm-chart"><i></i><i></i><i></i><i></i><i></i></div>' +
      '<div class="pm-goal"></div>',

    gestao:
      '<div class="pm-kan"><div class="pm-kcol"></div><div class="pm-kcol"></div><div class="pm-kcol"></div></div>' +
      '<div class="pm-kcard"></div>',

    pagamentos:
      '<div class="pm-flow"></div>' +
      '<div class="pm-diamond"></div>' +
      '<div class="pm-coin c1"></div>' +
      '<div class="pm-coin c2"></div>',

    analytics:
      '<div class="pm-bars"><i></i><i></i><i></i><i></i></div>' +
      '<svg class="pm-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">' +
        '<polyline points="2,34 20,26 38,30 56,16 74,20 98,6"></polyline>' +
      '</svg>'
  };

  var LABEL_TO_VARIANT = {
    'sites': 'sites',
    'loja virtual': 'loja',
    'business': 'business',
    'gestão': 'gestao',
    'gestao': 'gestao',
    'pagamentos': 'pagamentos',
    'analytics': 'analytics'
  };

  function fill(el, variant) {
    if (!SCENES[variant] || el.getAttribute('data-pm-done')) return;
    el.classList.add('pm');
    el.classList.add('pm-' + variant);
    if (!el.classList.contains('pm-hero-slot')) el.classList.add('pm-card');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = SCENES[variant];
    el.setAttribute('data-pm-done', '1');
  }

  /* 1) Cards de produto na home (.solution) */
  var cards = document.querySelectorAll('.solution');
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var heading = card.querySelector('h3');
    if (!heading) continue;
    var variant = LABEL_TO_VARIANT[heading.textContent.trim().toLowerCase()];
    if (!variant) continue;
    var scene = document.createElement('div');
    fill(scene, variant);
    card.insertBefore(scene, card.firstChild);
  }

  /* 2) Hero visual nas páginas de produto (detecta pelo eyebrow) */
  var eyebrow = document.querySelector('.page-hero .eyebrow');
  if (eyebrow) {
    var txt = eyebrow.textContent;
    var v = null;
    if (/sites|seo/i.test(txt)) v = 'sites';
    else if (/loja/i.test(txt)) v = 'loja';
    else if (/business/i.test(txt)) v = 'business';
    else if (/gest/i.test(txt)) v = 'gestao';
    else if (/pagamentos/i.test(txt)) v = 'pagamentos';
    else if (/analytics/i.test(txt)) v = 'analytics';

    if (v) {
      var hero = document.createElement('div');
      hero.className = 'pm-hero-slot';
      fill(hero, v);
      var pageHero = document.querySelector('.page-hero');
      if (pageHero && pageHero.parentNode) {
        pageHero.parentNode.insertBefore(hero, pageHero.nextSibling);
      }
    }
  }
})();
