/* NextLevel Marketing — motion de rede (canvas 2D leve) */
(function () {
  'use strict';
  var canvas = document.getElementById('motion-canvas');
  if (!canvas) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var ctx = canvas.getContext('2d');
  var width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var mouse = { x: -9999, y: -9999 };
  var linkDist = 170;

  function count() {
    var w = window.innerWidth;
    if (w < 640) return 24;
    if (w < 1024) return 40;
    return 54;
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var target = count();
    while (particles.length < target) particles.push(makeParticle());
    if (particles.length > target) particles.length = target;
  }

  function makeParticle() {
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.8,
      a: Math.random() * 0.5 + 0.18
    };
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', function () { mouse.x = -9999; mouse.y = -9999; });
  window.addEventListener('blur', function () { mouse.x = -9999; mouse.y = -9999; });

  resize();

  function frame() {
    ctx.clearRect(0, 0, width, height);

    var i, j, p, q, dx, dy, dist, op;
    for (i = 0; i < particles.length; i++) {
      p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(99, 102, 241, ' + p.a + ')';
      ctx.fill();
    }

    for (i = 0; i < particles.length; i++) {
      p = particles[i];
      for (j = i + 1; j < particles.length; j++) {
        q = particles[j];
        dx = p.x - q.x; dy = p.y - q.y;
        dist = dx * dx + dy * dy;
        if (dist < linkDist * linkDist) {
          dist = Math.sqrt(dist);
          op = (1 - dist / linkDist) * 0.3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(99, 102, 241, ' + op + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      // linha até o mouse
      if (mouse.x > -9998) {
        dx = p.x - mouse.x; dy = p.y - mouse.y;
        dist = dx * dx + dy * dy;
        if (dist < linkDist * linkDist) {
          dist = Math.sqrt(dist);
          op = (1 - dist / linkDist) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = 'rgba(139, 92, 246, ' + op + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* Carrega as cenas animadas por produto (delegado) */
(function () {
  if (typeof document === 'undefined') return;
  var s = document.createElement('script');
  s.src = '/static/product-motion.js';
  s.defer = true;
  document.body.appendChild(s);
})();
