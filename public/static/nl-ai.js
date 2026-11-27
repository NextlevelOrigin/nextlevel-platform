/* NextLevel — cliente de IA (busca, diagnostico, checkout) */
(function () {
  'use strict';

  var NL = (window.NL = window.NL || {});

  NL.ai = async function (payload) {
    try {
      var res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload || {})
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) { return null; }
  };

  NL.checkout = async function (payload) {
    try {
      var res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload || {})
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) { return null; }
  };

  /* Efeito maquina de escrever com cursor */
  NL.type = function (el, text, speed) {
    if (!el) return;
    speed = speed || 14;
    el.textContent = '';
    var caret = document.createElement('span');
    caret.className = 'caret';
    el.appendChild(caret);
    var i = 0;
    var full = String(text || '');
    function step() {
      if (i >= full.length) { caret.remove(); return; }
      caret.insertAdjacentText('beforebegin', full.charAt(i));
      i++;
      setTimeout(step, speed);
    }
    step();
  };

  /* ---------------- Busca com IA (home) ---------------- */
  function initSearch() {
    var form = document.getElementById('ai-search-form');
    if (!form) return;
    var input = document.getElementById('ai-search-input');
    var panel = document.getElementById('ai-answer');
    var chips = document.getElementById('ai-chips');

    function loading() {
      panel.hidden = false;
      panel.innerHTML = '<div class="ai-head"><svg class="spark" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" stroke-linecap="round"/></svg>IA NextLevel</div>' +
        '<div class="ai-loading"><i></i><i></i><i></i> analisando sua necessidade...</div>';
    }

    function render(data) {
      panel.hidden = false;
      var src = data.source === 'llm' ? 'IA · modelo conectado' : 'IA · motor local';
      panel.innerHTML = '<div class="ai-head"><svg class="spark" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" stroke-linecap="round"/></svg>IA NextLevel <span class="ai-src">' + src + '</span></div>' +
        '<div class="ai-summary" id="ai-summary"></div>' +
        '<div class="ai-results" id="ai-results"></div>';

      NL.type(document.getElementById('ai-summary'), data.summary || '');

      var wrap = document.getElementById('ai-results');
      (data.results || []).forEach(function (r) {
        var a = document.createElement('a');
        a.className = 'ai-result';
        a.href = r.url;
        a.innerHTML = '<div><div class="rname"></div><div class="rwhy"></div></div><span class="rgo">Abrir →</span>';
        a.querySelector('.rname').textContent = r.name;
        a.querySelector('.rwhy').textContent = r.why;
        wrap.appendChild(a);
      });
    }

    function run(q) {
      q = (q || '').trim();
      if (!q) return;
      loading();
      NL.ai({ intent: 'search', q: q }).then(function (data) {
        if (!data) {
          panel.hidden = false;
          panel.innerHTML = '<div class="ai-head">IA NextLevel</div><div class="ai-summary">Nao consegui responder agora. Tente novamente ou veja as <a href="/static/home-nextlevel-tech.html#plataforma" style="color:var(--accent)">solucoes</a>.</div>';
          return;
        }
        render(data);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      run(input.value);
    });

    if (chips) {
      chips.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-q]');
        if (!b) return;
        input.value = b.getAttribute('data-q');
        run(input.value);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
  } else {
    initSearch();
  }
})();
