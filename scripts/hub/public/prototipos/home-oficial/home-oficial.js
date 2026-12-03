(function () {
  'use strict';

  // Expandir/recolher detalhes dos planos
  document.querySelectorAll('.expandir').forEach(function (botao) {
    var targetId = botao.getAttribute('aria-controls');
    var detalhes = document.getElementById(targetId);
    if (!detalhes) return;

    botao.addEventListener('click', function () {
      var expandido = botao.getAttribute('aria-expanded') === 'true';
      botao.setAttribute('aria-expanded', String(!expandido));
      detalhes.hidden = expandido;
      botao.textContent = expandido ? 'Ver detalhes' : 'Recolher';
    });
  });

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', href);
      }
    });
  });

  // Destaque do item ativo na navegação do board
  var secoes = document.querySelectorAll('.secao-board[id]');
  var navLinks = document.querySelectorAll('.board-nav a[href^="#"]');

  function atualizarNavAtivo() {
    var scrollY = window.scrollY + 120;
    var ativo = null;
    secoes.forEach(function (sec) {
      var topo = sec.offsetTop;
      var altura = sec.offsetHeight;
      if (scrollY >= topo && scrollY < topo + altura) {
        ativo = sec.id;
      }
    });
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href').slice(1);
      if (href === ativo) {
        link.style.background = 'var(--card-2)';
        link.style.color = 'var(--text)';
      } else {
        link.style.background = '';
        link.style.color = '';
      }
    });
  }

  window.addEventListener('scroll', atualizarNavAtivo, { passive: true });
  atualizarNavAtivo();

  // Animação de entrada dos cards
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'card-entra 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.ho-card, .ho-plano, .ho-implantacao-card, .ho-agencia-card, .ho-modulo, .ho-limpeza-card').forEach(function (el) {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // Keyframes para animação de entrada (injetado via JS para evitar CSS extra)
  var style = document.createElement('style');
  style.textContent = `
    @keyframes card-entra {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: none; }
    }
  `;
  document.head.appendChild(style);
})();
