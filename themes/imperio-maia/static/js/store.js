(function () {
  "use strict";

  function initHero(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-slide]"));
    if (slides.length < 2) return;

    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-carousel-dot]"));
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var seconds = parseFloat(root.getAttribute("data-interval-seconds")) || 7;
    var autoplay = root.getAttribute("data-autoplay") !== "false";
    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var index = 0;
    var timer = null;

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        var link = slide.querySelector("a");
        if (link) link.tabIndex = active ? 0 : -1;
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-selected", i === index ? "true" : "false");
      });
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (!autoplay || reduceMotion) return;
      timer = window.setInterval(function () {
        show(index + 1);
      }, Math.max(4, seconds) * 1000);
    }

    if (prev) {
      prev.addEventListener("click", function () {
        show(index - 1);
        start();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        show(index + 1);
        start();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        show(i);
        start();
      });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        show(index - 1);
        start();
      }
      if (event.key === "ArrowRight") {
        show(index + 1);
        start();
      }
    });

    show(0);
    start();
  }

  function initCountdown(root) {
    var target = Date.parse(root.getAttribute("data-countdown") || "");
    if (!Number.isFinite(target)) return;

    var daysEl = root.querySelector("[data-countdown-days]");
    var hoursEl = root.querySelector("[data-countdown-hours]");
    var minutesEl = root.querySelector("[data-countdown-minutes]");
    var secondsEl = root.querySelector("[data-countdown-seconds]");
    var liveEl = root.querySelector("[data-countdown-live]");
    var timer = null;

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function setText(el, value) {
      if (el) el.textContent = value;
    }

    function update() {
      var diff = target - Date.now();

      if (diff <= 0) {
        setText(daysEl, "00");
        setText(hoursEl, "00");
        setText(minutesEl, "00");
        setText(secondsEl, "00");
        root.classList.add("is-live");
        if (liveEl) liveEl.hidden = false;
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
        return;
      }

      var total = Math.floor(diff / 1000);
      setText(daysEl, String(Math.floor(total / 86400)));
      setText(hoursEl, pad(Math.floor((total % 86400) / 3600)));
      setText(minutesEl, pad(Math.floor((total % 3600) / 60)));
      setText(secondsEl, pad(total % 60));
    }

    update();
    timer = window.setInterval(update, 1000);
  }

  function initDockSearch() {
    document.querySelectorAll("[data-dock-search]").forEach(function (button) {
      button.addEventListener("click", function () {
        var input = document.querySelector(".sn-search input");
        if (!input) return;
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(function () {
          input.focus({ preventScroll: true });
        }, 260);
      });
    });
  }

  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;

    var triggers = document.querySelectorAll("[data-nav-open]");
    var closers = document.querySelectorAll("[data-nav-close]");
    var closeButton = nav.querySelector(".sn-nav-close");
    var lastFocus = null;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      nav.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("sn-nav-open", open);
      triggers.forEach(function (element) {
        element.setAttribute("aria-expanded", open ? "true" : "false");
      });

      if (open) {
        lastFocus = document.activeElement;
        if (closeButton) {
          window.setTimeout(function () {
            closeButton.focus({ preventScroll: true });
          }, 40);
        }
      } else if (lastFocus) {
        lastFocus.focus({ preventScroll: true });
        lastFocus = null;
      }
    }

    triggers.forEach(function (element) {
      element.addEventListener("click", function (event) {
        event.preventDefault();
        setOpen(true);
      });
    });

    closers.forEach(function (element) {
      element.addEventListener("click", function (event) {
        if (element.tagName !== "A") event.preventDefault();
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  function storeSlug() {
    if (window.SN_STORE && window.SN_STORE.slug) return window.SN_STORE.slug;
    return document.body.getAttribute("data-store-slug") || "store";
  }

  function cartKey() {
    return "sn_cart_v1_" + storeSlug();
  }

  function formatMoney(cents) {
    var value = Number(cents || 0) / 100;
    try {
      return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
    } catch (error) {
      return "R$ " + value.toFixed(2).replace(".", ",");
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readCart() {
    try {
      var raw = window.localStorage.getItem(cartKey());
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        return item && item.id && Number(item.price) >= 0 && Number(item.qty) > 0;
      });
    } catch (error) {
      return [];
    }
  }

  function cartCount(items) {
    return items.reduce(function (sum, item) {
      return sum + Number(item.qty || 0);
    }, 0);
  }

  function cartTotal(items) {
    return items.reduce(function (sum, item) {
      return sum + Number(item.price || 0) * Number(item.qty || 0);
    }, 0);
  }

  function updateBadges(items) {
    var list = items || readCart();
    var count = cartCount(list);
    document.querySelectorAll(".sn-cart-badge, .sn-dock-badge").forEach(function (badge) {
      var changed = badge.textContent !== String(count);
      badge.textContent = String(count);
      badge.hidden = count === 0;
      if (changed && count > 0) {
        badge.classList.remove("is-pop");
        void badge.offsetWidth;
        badge.classList.add("is-pop");
        window.setTimeout(function () {
          badge.classList.remove("is-pop");
        }, 380);
      }
    });
  }

  function writeCart(items) {
    try {
      window.localStorage.setItem(cartKey(), JSON.stringify(items));
    } catch (error) {
      // armazenamento indisponível
    }
    updateBadges(items);
  }

  function showToast(html, options) {
    var opts = options || {};
    var toast = document.createElement("div");
    toast.className = "sn-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = html;
    var close = toast.querySelector("[data-toast-close]");
    function remove() {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }
    if (close) close.addEventListener("click", remove);
    document.body.appendChild(toast);
    window.setTimeout(remove, opts.timeout || 4500);
    return toast;
  }

  function addToCart(data, source) {
    var items = readCart();
    var id = String(data.id || "");
    if (!id) return items;
    var found = null;
    for (var i = 0; i < items.length; i += 1) {
      if (String(items[i].id) === id) {
        found = items[i];
        break;
      }
    }
    if (found) {
      found.qty = Number(found.qty) + 1;
    } else {
      items.push({
        id: id,
        name: data.name || "Produto",
        price: Number(data.price) || 0,
        image: data.image || "",
        url: data.url || "/product/" + id,
        qty: 1
      });
    }
    writeCart(items);
    flyToCart(source, data);
    showToast(
      '<div><strong>Adicionado à sacola</strong><small>' +
        escapeHtml(data.name || "Produto") +
        '</small></div><a href="/cart">Ver sacola</a>' +
        '<button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>'
    );
    return items;
  }

  function initAddToCart() {
    document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.disabled) return;
        addToCart({
          id: button.getAttribute("data-product-id"),
          name: button.getAttribute("data-product-name"),
          price: button.getAttribute("data-product-price"),
          image: button.getAttribute("data-product-image"),
          url: button.getAttribute("data-product-url")
        }, button);
        confirmButton(button);
      });
    });
  }

  function initBuyNow() {
    document.querySelectorAll("[data-buy-now]").forEach(function (button) {
      button.addEventListener("click", function () {
        var scope = button.closest(".sn-pdp-actions") || document;
        var add = scope.querySelector("[data-add-to-cart]");
        if (add && !add.disabled) {
          addToCart({
            id: add.getAttribute("data-product-id"),
            name: add.getAttribute("data-product-name"),
            price: add.getAttribute("data-product-price"),
            image: add.getAttribute("data-product-image"),
            url: add.getAttribute("data-product-url")
          }, add);
        }
        window.location.href = button.getAttribute("data-cart-url") || "/cart";
      });
    });
  }

  function initCartPage() {
    var root = document.querySelector("[data-cart-root]");
    if (!root) return;

    var linesEl = root.querySelector("[data-cart-lines]");
    var contentEl = root.querySelector("[data-cart-content]");
    var emptyEl = root.querySelector("[data-cart-empty]");
    var subtotalEl = root.querySelector("[data-cart-subtotal]");
    var totalEl = root.querySelector("[data-cart-total]");
    var shipEl = root.querySelector("[data-cart-ship]");
    var shipText = root.querySelector("[data-cart-ship-text]");
    var shipFill = root.querySelector("[data-cart-ship-fill]");
    var shareLink = root.querySelector("[data-cart-share]");
    var copyBtn = root.querySelector("[data-cart-copy]");
    var downloadBtn = root.querySelector("[data-cart-download]");
    var freeFrom = Number(root.getAttribute("data-free-from") || 0);
    var discountRow = root.querySelector("[data-cart-discount-row]");
    var discountEl = root.querySelector("[data-cart-discount]");
    var couponCodeEl = root.querySelector("[data-cart-coupon-code]");
    var couponForm = root.querySelector("[data-coupon-form]");
    var couponInput = root.querySelector("[data-coupon-input]");
    var reserveEl = root.querySelector("[data-cart-reserve]");

    var COUPON_KEY = "ip_coupon_" + storeSlug();
    var COUPONS = { PRIMEIRA10: 0.1, BEMVINDA15: 0.15, OURO20: 0.2 };
    function readCoupon() {
      try {
        var value = window.localStorage.getItem(COUPON_KEY);
        return value && COUPONS[value] ? value : "";
      } catch (error) {
        return "";
      }
    }
    function writeCoupon(code) {
      try {
        if (code) window.localStorage.setItem(COUPON_KEY, code);
        else window.localStorage.removeItem(COUPON_KEY);
      } catch (error) {
        // armazenamento indisponível
      }
    }

    function lineHtml(item) {
      var image = item.image
        ? '<img src="' + escapeHtml(item.image) + '" alt="" loading="lazy">'
        : "";
      return (
        '<article class="sn-cart-line" data-key="' + escapeHtml(item.id) + '">' +
          '<a class="sn-cart-thumb" href="' + escapeHtml(item.url) + '">' + image + "</a>" +
          "<div>" +
            '<a class="sn-cart-name" href="' + escapeHtml(item.url) + '">' + escapeHtml(item.name) + "</a>" +
            '<span class="sn-cart-unit">' + formatMoney(item.price) + " cada</span>" +
            '<div class="sn-cart-controls">' +
              '<div class="sn-cart-qty">' +
                '<button type="button" data-qty="-1" aria-label="Diminuir">−</button>' +
                "<span>" + Number(item.qty) + "</span>" +
                '<button type="button" data-qty="1" aria-label="Aumentar">+</button>' +
              "</div>" +
              '<button type="button" class="sn-cart-remove" data-remove>Remover</button>' +
            "</div>" +
          "</div>" +
          '<div class="sn-cart-line-total">' +
            formatMoney(Number(item.price) * Number(item.qty)) +
          "</div>" +
        "</article>"
      );
    }

    function storeName() {
      var meta = document.querySelector('meta[property="og:site_name"]');
      return meta && meta.content ? meta.content : "Loja";
    }

    function cartPageUrl() {
      var path = root.getAttribute("data-cart-url") || "/cart";
      return window.location.origin + path;
    }

    function summaryText(items) {
      var lines = items.map(function (item) {
        return "• " + item.qty + "x " + item.name + " — " + formatMoney(Number(item.price) * Number(item.qty));
      });
      return "Minha sacola na " + storeName() + ":\n" + lines.join("\n") +
        "\n\nTotal: " + formatMoney(cartTotal(items)) +
        "\n\nFinalizar ou continuar depois:\n" + cartPageUrl();
    }

    function refreshShare(items) {
      if (!items.length) return;
      var text = summaryText(items);
      if (shareLink) shareLink.setAttribute("href", "https://wa.me/?text=" + encodeURIComponent(text));
    }

    function copySummary(items) {
      if (!items.length) return;
      var text = summaryText(items);
      function fallback() {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); } catch (error) {}
        if (area.parentNode) area.parentNode.removeChild(area);
      }
      function done() {
        showToast('<div><strong>Resumo copiado</strong><small>Cole no WhatsApp ou onde quiser.</small></div><button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>', { timeout: 3400 });
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); done(); });
      } else {
        fallback();
        done();
      }
    }

    function downloadSummary(items) {
      if (!items.length) return;
      var blob = new Blob([summaryText(items)], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "sacola-" + storeSlug() + ".txt";
      document.body.appendChild(link);
      link.click();
      if (link.parentNode) link.parentNode.removeChild(link);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    }

    function render() {
      var items = readCart();
      updateBadges(items);

      if (!items.length) {
        if (contentEl) contentEl.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        return;
      }

      if (contentEl) contentEl.hidden = false;
      if (emptyEl) emptyEl.hidden = true;
      if (linesEl) linesEl.innerHTML = items.map(lineHtml).join("");
      refreshShare(items);

      var total = cartTotal(items);
      var couponCode = readCoupon();
      var discount = couponCode ? Math.round(total * COUPONS[couponCode]) : 0;
      var finalTotal = Math.max(0, total - discount);
      if (subtotalEl) subtotalEl.textContent = formatMoney(total);
      if (totalEl) totalEl.textContent = formatMoney(finalTotal);
      if (discountRow && discountEl && couponCodeEl) {
        if (discount > 0) {
          discountRow.hidden = false;
          discountEl.textContent = "-" + formatMoney(discount);
          couponCodeEl.textContent = couponCode;
        } else {
          discountRow.hidden = true;
        }
      }

      if (freeFrom > 0 && shipEl) {
        shipEl.hidden = false;
        var remaining = freeFrom - total;
        var pct = Math.max(0, Math.min(100, Math.round((total / freeFrom) * 100)));
        if (shipFill) shipFill.style.width = pct + "%";
        if (shipText) {
          shipText.textContent = remaining > 0
            ? "Faltam " + formatMoney(remaining) + " para o frete grátis"
            : "Você ganhou frete grátis!";
        }
      }

      if (linesEl) {
        linesEl.onclick = function (event) {
          var target = event.target;
          if (!target || !target.closest) return;
          var line = target.closest("[data-key]");
          if (!line) return;
          var key = line.getAttribute("data-key");
          var current = readCart();

          if (target.hasAttribute("data-remove")) {
            current = current.filter(function (item) {
              return String(item.id) !== key;
            });
            writeCart(current);
            render();
            return;
          }

          if (target.hasAttribute("data-qty")) {
            var delta = Number(target.getAttribute("data-qty"));
            current.forEach(function (item) {
              if (String(item.id) === key) item.qty = Number(item.qty) + delta;
            });
            current = current.filter(function (item) {
              return Number(item.qty) > 0;
            });
            writeCart(current);
            render();
          }
        };
      }
    }

    if (shareLink) {
      shareLink.addEventListener("click", function (event) {
        if (!readCart().length) event.preventDefault();
      });
    }
    if (copyBtn) copyBtn.addEventListener("click", function () { copySummary(readCart()); });
    if (downloadBtn) downloadBtn.addEventListener("click", function () { downloadSummary(readCart()); });

    if (couponForm) {
      couponForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var raw = (couponInput && couponInput.value ? couponInput.value : "").trim().toUpperCase();
        if (COUPONS[raw]) {
          writeCoupon(raw);
          if (couponInput) couponInput.value = "";
          render();
          showToast('<div><strong>Cupom aplicado!</strong><small>' + raw + " · " + Math.round(COUPONS[raw] * 100) + "% de desconto</small></div><button type=\"button\" class=\"sn-toast-close\" data-toast-close aria-label=\"Fechar\">×</button>");
        } else {
          showToast('<div><strong>Cupom inválido</strong><small>Primeira compra? Use PRIMEIRA10 (10% off).</small></div><button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>', { timeout: 3400 });
        }
      });
    }

    if (reserveEl) {
      var reserveLeft = 600;
      var paintReserve = function () {
        var m = Math.floor(reserveLeft / 60);
        var sec = reserveLeft % 60;
        reserveEl.textContent = (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec;
      };
      paintReserve();
      window.setInterval(function () {
        reserveLeft = reserveLeft > 0 ? reserveLeft - 1 : 600;
        paintReserve();
      }, 1000);
    }

    render();
    window.addEventListener("storage", function (event) {
      if (event.key === cartKey()) render();
    });
  }

  function initLiveOffers() {
    var root = document.querySelector("[data-live-offers]");
    if (!root) return;
    var items = Array.prototype.slice.call(root.querySelectorAll("[data-live-item]"));
    if (items.length < 2) return;
    var index = 0;
    var timer = null;

    function show(next) {
      index = (next + items.length) % items.length;
      items.forEach(function (item, i) {
        var active = i === index;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-hidden", active ? "false" : "true");
      });
    }

    function start() {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(function () {
        show(index + 1);
      }, 6000);
    }

    root.addEventListener("mouseenter", function () {
      if (timer) window.clearInterval(timer);
    });
    root.addEventListener("mouseleave", start);
    start();
  }

  function initSocialProof() {
    var dataEl = document.querySelector("[data-social-proof-data]");
    if (!dataEl) return;
    var items;
    try {
      items = JSON.parse(dataEl.textContent || "[]");
    } catch (error) {
      return;
    }
    if (!Array.isArray(items) || !items.length) return;

    var key = "sn_proof_" + storeSlug();
    try {
      if (window.sessionStorage.getItem(key)) return;
    } catch (error) {
      // sem sessionStorage
    }

    var shown = 0;
    function proof() {
      if (shown >= 3) return;
      var item = items[shown % items.length];
      shown += 1;
      try {
        window.sessionStorage.setItem(key, "1");
      } catch (error) {
        // sem sessionStorage
      }
      showToast(
        "<div><strong>" + escapeHtml(item.name) + ", de " + escapeHtml(item.city) +
          '<span class="sn-toast-demo">exemplo</span></strong><small>comprou ' +
          escapeHtml(item.product) + " há " + Number(item.minutes) + " min</small></div>" +
          '<button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>',
        { timeout: 7000 }
      );
      window.setTimeout(proof, 45000);
    }
    window.setTimeout(proof, 9000);
  }

  function initBootLoader() {
    var boot = document.querySelector("[data-boot]");
    if (!boot) return;
    var start = (window.performance && performance.now) ? performance.now() : Date.now();
    var hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      var now = (window.performance && performance.now) ? performance.now() : Date.now();
      var wait = Math.max(0, 360 - (now - start));
      window.setTimeout(function () {
        boot.classList.add("is-done");
        window.setTimeout(function () {
          if (boot.parentNode) boot.parentNode.removeChild(boot);
        }, 420);
      }, wait);
    }
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
    window.setTimeout(hide, 1400);
  }

  function flyToCart(source, data) {
    if (!source || !data) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var target = document.querySelector(".sn-cart2") || document.querySelector('.sn-dock-item[href*="cart"]');
    if (!target || !source.getBoundingClientRect) return;
    var from = source.getBoundingClientRect();
    var to = target.getBoundingClientRect();
    if (!from.width || !to.width) return;
    var node;
    if (data.image) {
      node = document.createElement("img");
      node.src = data.image;
      node.alt = "";
    } else {
      node = document.createElement("span");
    }
    node.className = "sn-fly";
    node.style.left = from.left + from.width / 2 - 19 + "px";
    node.style.top = from.top + from.height / 2 - 19 + "px";
    document.body.appendChild(node);
    var dx = to.left + to.width / 2 - (from.left + from.width / 2);
    var dy = to.top + to.height / 2 - (from.top + from.height / 2);
    var remove = function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    };
    if (!node.animate) {
      window.setTimeout(remove, 60);
      return;
    }
    var flight = node.animate(
      [
        { transform: "translate3d(0,0,0) scale(1)", opacity: 1 },
        { transform: "translate3d(" + dx * 0.55 + "px," + (dy * 0.55 - 46) + "px,0) scale(.72)", opacity: 0.95, offset: 0.55 },
        { transform: "translate3d(" + dx + "px," + dy + "px,0) scale(.16)", opacity: 0.15 }
      ],
      { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" }
    );
    flight.onfinish = remove;
    if (target.animate) {
      target.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" }],
        { duration: 320, delay: 400, easing: "ease-out" }
      );
    }
  }

  function confirmButton(button) {
    if (!button) return;
    if (!button.getAttribute("data-label")) button.setAttribute("data-label", button.textContent);
    button.classList.add("is-added");
    button.textContent = "Adicionado ✓";
    window.clearTimeout(button._addedTimer);
    button._addedTimer = window.setTimeout(function () {
      button.classList.remove("is-added");
      button.textContent = button.getAttribute("data-label") || "Adicionar à sacola";
    }, 1200);
  }

  function initRipple() {
    document.addEventListener("pointerdown", function (event) {
      var button = event.target && event.target.closest ? event.target.closest(".sn-btn, .sn-slide-btn, .sn-hero2-btn, .sn-nav2-explore") : null;
      if (!button || button.disabled) return;
      var rect = button.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement("span");
      ripple.className = "sn-ripple";
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = event.clientX - rect.left - size / 2 + "px";
      ripple.style.top = event.clientY - rect.top - size / 2 + "px";
      button.appendChild(ripple);
      window.setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 480);
    }, { passive: true });
  }

  function initLivePulse() {
    var roots = Array.prototype.slice.call(document.querySelectorAll("[data-live-pulse]"));
    if (!roots.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function seed(value) {
      var hash = 0;
      for (var i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) % 997;
      return hash;
    }
    var states = roots.map(function (root) {
      var id = root.getAttribute("data-product-seed") || "";
      var offset = id ? seed(id) % 19 : 0;
      return {
        root: root,
        viewers: Math.max(3, (Number(root.getAttribute("data-base-viewers")) || 48) + offset),
        buying: Math.max(1, (Number(root.getAttribute("data-base-buying")) || 7) + (offset % 5))
      };
    });
    function paint() {
      states.forEach(function (state) {
        var viewers = state.root.querySelector("[data-live-viewers]");
        var buying = state.root.querySelector("[data-live-buying]");
        if (viewers) viewers.textContent = String(state.viewers);
        if (buying) buying.textContent = String(state.buying);
      });
    }
    paint();
    if (reduce) return;
    window.setInterval(function () {
      if (document.hidden) return;
      states.forEach(function (state) {
        var step = 1 + Math.floor(Math.random() * 3);
        state.viewers = Math.max(3, state.viewers + (Math.random() < 0.5 ? -step : step));
        if (Math.random() < 0.4) {
          state.buying = Math.max(1, state.buying + (Math.random() < 0.5 ? -1 : 1));
        }
      });
      paint();
    }, 6500);
  }

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var targets = Array.prototype.slice.call(document.querySelectorAll("main > section:not(.sn-hero3):not(.sn-liveband), .sn-section, .sn-trust, .sn-story, .sn-news, .sn-live"));
    targets = targets.filter(function (el, i) { return el && targets.indexOf(el) === i; });
    if (!targets.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    targets.forEach(function (el) {
      el.classList.add("sn-reveal");
      observer.observe(el);
    });
  }

  function initGallery() {
    document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
      var main = gallery.querySelector("[data-gallery-main]");
      var thumbs = gallery.querySelectorAll("[data-gallery-thumb]");
      if (!main || !thumbs.length) return;
      thumbs.forEach(function (thumb) {
        thumb.addEventListener("click", function () {
          var src = thumb.getAttribute("data-src");
          if (!src) return;
          main.src = src;
          thumbs.forEach(function (item) {
            item.classList.remove("is-active");
          });
          thumb.classList.add("is-active");
        });
      });
    });
  }

  function initNewsletter() {
    document.querySelectorAll("[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var msg = form.querySelector("[data-newsletter-msg]");
        if (!input || !msg) return;
        var value = String(input.value || "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          msg.hidden = false;
          msg.textContent = "Digite um e-mail válido.";
          msg.style.color = "var(--sn-danger)";
          input.focus();
          return;
        }
        try {
          window.localStorage.setItem("sn_news_" + storeSlug(), value);
        } catch (error) {
          // sem localStorage
        }
        msg.hidden = false;
        msg.style.color = "";
        msg.textContent = "Cadastro salvo nesta prévia. O envio real entra na próxima etapa.";
        form.reset();
      });
    });
  }

  function initWhatsAppStatus() {
    var status = document.querySelector("[data-wa-status]");
    if (!status) return;
    var now = new Date();
    var day = now.getDay();
    var hour = now.getHours();
    var online = day >= 1 && day <= 6 && hour >= 9 && hour < 18;
    status.textContent = online ? "Online agora" : "Deixe sua mensagem";
    status.classList.toggle("is-online", online);
  }

  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach(function (root) {
      var track = root.querySelector("[data-carousel-track]");
      var prev = root.querySelector("[data-carousel-prev]");
      var next = root.querySelector("[data-carousel-next]");
      if (!track) return;

      function step() {
        var item = track.querySelector(".sn-carousel-item");
        return item ? item.getBoundingClientRect().width + 16 : 280;
      }

      function update() {
        var max = track.scrollWidth - track.clientWidth - 2;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= max;
        root.classList.toggle("is-static", max <= 0);
      }

      if (prev) {
        prev.addEventListener("click", function () {
          track.scrollBy({ left: -step(), behavior: "smooth" });
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          track.scrollBy({ left: step(), behavior: "smooth" });
        });
      }
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  function addItemsBulk(list) {
    var items = readCart();
    var totalQty = 0;

    list.forEach(function (entry) {
      var data = entry.data || {};
      var qty = Number(entry.qty) || 0;
      if (!data.id || qty <= 0) return;

      var found = null;
      for (var i = 0; i < items.length; i += 1) {
        if (String(items[i].id) === String(data.id)) {
          found = items[i];
          break;
        }
      }

      if (found) {
        found.qty = Number(found.qty) + qty;
      } else {
        items.push({
          id: String(data.id),
          name: data.name || "Produto",
          price: Number(data.price) || 0,
          image: data.image || "",
          url: data.url || "/product/" + data.id,
          qty: qty
        });
      }
      totalQty += qty;
    });

    if (!totalQty) return;
    writeCart(items);
    showToast(
      "<div><strong>" + totalQty + (totalQty === 1 ? " item adicionado" : " itens adicionados") +
        '</strong><small>Sacola atualizada</small></div><a href="/cart">Ver sacola</a>' +
        '<button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>'
    );
  }

  function initAtacadoExpress() {
    var root = document.querySelector("[data-express]");
    if (!root) return;

    var cards = Array.prototype.slice.call(root.querySelectorAll("[data-express-card]"));
    var grid = root.querySelector("[data-express-grid]");
    var category = root.querySelector("[data-express-category]");
    var price = root.querySelector("[data-express-price]");
    var priceLabel = root.querySelector("[data-express-price-label]");
    var countEl = root.querySelector("[data-express-count]");
    var addBtn = root.querySelector("[data-express-add]");
    var empty = root.querySelector("[data-express-empty]");
    if (!grid || !cards.length) return;

    var prices = cards.map(function (card) {
      return Number(card.getAttribute("data-price")) || 0;
    });
    var maxPrice = Math.max.apply(null, prices);
    var ceiling = Math.max(1000, Math.ceil(maxPrice / 1000) * 1000);

    if (price) {
      price.max = String(ceiling);
      price.value = String(ceiling);
    }

    function updatePriceLabel() {
      if (priceLabel) priceLabel.textContent = formatMoney(Number(price ? price.value : ceiling));
    }

    function selectedCount() {
      return cards.reduce(function (sum, card) {
        var qty = card.querySelector("[data-express-qty]");
        return sum + (qty ? Number(qty.textContent) || 0 : 0);
      }, 0);
    }

    function updateBar() {
      var count = selectedCount();
      if (countEl) countEl.textContent = count === 0 ? "0 itens" : count + (count === 1 ? " item" : " itens");
      if (addBtn) {
        addBtn.disabled = count === 0;
        addBtn.textContent = count === 0
          ? "Adicionar ao carrinho"
          : "Adicionar " + count + (count === 1 ? " item" : " itens");
      }
    }

    function cardData(card) {
      var add = card.querySelector("[data-express-card-add]");
      if (!add) return null;
      return {
        id: add.getAttribute("data-product-id"),
        name: add.getAttribute("data-product-name"),
        price: add.getAttribute("data-product-price"),
        image: add.getAttribute("data-product-image"),
        url: add.getAttribute("data-product-url")
      };
    }

    function applyFilters() {
      var cat = category ? category.value : "";
      var max = price ? Number(price.value) : ceiling;
      var visible = 0;

      cards.forEach(function (card) {
        var okCategory = !cat || card.getAttribute("data-category") === cat;
        var okPrice = Number(card.getAttribute("data-price")) <= max;
        var show = okCategory && okPrice;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (empty) empty.hidden = visible !== 0;
      updatePriceLabel();
    }

    if (category) category.addEventListener("change", applyFilters);
    if (price) price.addEventListener("input", applyFilters);

    root.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var card = target.closest("[data-express-card]");
      if (!card) return;
      var qtyEl = card.querySelector("[data-express-qty]");
      if (!qtyEl) return;

      if (target.hasAttribute("data-express-plus")) {
        qtyEl.textContent = String((Number(qtyEl.textContent) || 0) + 1);
        updateBar();
      }
      if (target.hasAttribute("data-express-minus")) {
        qtyEl.textContent = String(Math.max(0, (Number(qtyEl.textContent) || 0) - 1));
        updateBar();
      }

      if (target.hasAttribute("data-express-card-add")) {
        if (target.disabled) return;
        var qty = Number(qtyEl.textContent) || 0;
        if (qty <= 0) qty = 1;
        var data = cardData(card);
        if (data) {
          addItemsBulk([{ qty: qty, data: data }]);
          qtyEl.textContent = "0";
          updateBar();
        }
      }
    });

    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var list = [];
        cards.forEach(function (card) {
          var qtyEl = card.querySelector("[data-express-qty]");
          var add = card.querySelector("[data-express-card-add]");
          var data = cardData(card);
          var qty = qtyEl ? Number(qtyEl.textContent) || 0 : 0;
          if (!add || add.disabled || !data || qty <= 0) return;
          list.push({ qty: qty, data: data });
        });

        if (!list.length) return;
        addItemsBulk(list);
        cards.forEach(function (card) {
          var qtyEl = card.querySelector("[data-express-qty]");
          if (qtyEl) qtyEl.textContent = "0";
        });
        updateBar();
      });
    }

    applyFilters();
    updateBar();
  }

  function initHeroTech() {
    var root = document.querySelector("[data-hero-tech]");
    if (!root) return;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var wordEl = root.querySelector("[data-hero-word]");
    var wordsRaw = root.getAttribute("data-hero-words") || "";
    var words = wordsRaw.split(",").map(function (word) {
      return word.trim();
    }).filter(Boolean);

    if (wordEl && words.length > 1 && !reduceMotion) {
      var index = 0;
      window.setInterval(function () {
        index = (index + 1) % words.length;
        wordEl.classList.add("is-out");
        window.setTimeout(function () {
          wordEl.textContent = words[index];
          wordEl.classList.remove("is-out");
        }, 200);
      }, 2800);
    }

    var clock = root.querySelector("[data-hero-clock]");
    function updateClock() {
      if (!clock) return;
      try {
        clock.textContent = new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date());
      } catch (error) {
        clock.textContent = "";
      }
    }
    updateClock();
    window.setInterval(updateClock, 30000);

    var stage = root.querySelector("[data-hero-stage]");
    if (stage && !reduceMotion && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      root.addEventListener("mousemove", function (event) {
        var rect = root.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty("--px", (x * 12).toFixed(2) + "px");
        stage.style.setProperty("--py", (y * 12).toFixed(2) + "px");
      });
      root.addEventListener("mouseleave", function () {
        stage.style.setProperty("--px", "0px");
        stage.style.setProperty("--py", "0px");
      });
    }
  }


  function initDrop() {
    var root = document.querySelector("[data-drop]");
    if (!root) return;
    var target = Date.parse(root.getAttribute("data-drop-target") || "");
    var start = Date.parse(root.getAttribute("data-drop-start") || "");
    if (!Number.isFinite(target)) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var units = {
      days: root.querySelector('[data-drop-unit="days"]'),
      hours: root.querySelector('[data-drop-unit="hours"]'),
      minutes: root.querySelector('[data-drop-unit="minutes"]'),
      seconds: root.querySelector('[data-drop-unit="seconds"]')
    };
    var progress = root.querySelector("[data-drop-progress]");
    var progressLabel = root.querySelector("[data-drop-progress-label]");
    var remaining = root.querySelector("[data-drop-remaining]");
    var feed = root.querySelector("[data-drop-feed]");
    var feedItems = Array.prototype.slice.call(root.querySelectorAll("[data-drop-feed-item]"));
    var feedIndex = 0;
    var first = true;

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function setUnit(key, value) {
      var el = units[key];
      if (!el || el.textContent === value) return;
      el.textContent = value;
      if (!reduce && !first) {
        var unit = el.parentNode;
        if (unit) {
          unit.classList.remove("is-flip");
          void unit.offsetWidth;
          unit.classList.add("is-flip");
        }
      }
    }

    function update() {
      var now = Date.now();
      var diff = target - now;

      if (diff <= 0) {
        setUnit("days", "00");
        setUnit("hours", "00");
        setUnit("minutes", "00");
        setUnit("seconds", "00");
        root.classList.add("is-live");
        if (remaining) remaining.textContent = "Drop liberado";
        if (progressLabel) progressLabel.textContent = "Aquecimento 100%";
        if (progress) progress.style.width = "100%";
        first = false;
        return;
      }

      var total = Math.floor(diff / 1000);
      setUnit("days", pad(Math.floor(total / 86400)));
      setUnit("hours", pad(Math.floor((total % 86400) / 3600)));
      setUnit("minutes", pad(Math.floor((total % 3600) / 60)));
      setUnit("seconds", pad(total % 60));

      var span = Number.isFinite(start) ? target - start : 0;
      var pct = span > 0 ? Math.min(100, Math.max(0, Math.round(((now - start) / span) * 100))) : 0;
      if (progress) progress.style.width = pct + "%";
      if (progressLabel) progressLabel.textContent = "Aquecimento " + pct + "%";
      if (remaining) {
        var days = Math.floor(total / 86400);
        remaining.textContent = days === 0 ? "É hoje" : (days === 1 ? "Falta 1 dia" : "Faltam " + days + " dias");
      }
      first = false;
    }

    function rotateFeed() {
      if (!feed || feedItems.length < 2) return;
      feedIndex = (feedIndex + 1) % feedItems.length;
      feed.classList.add("is-out");
      window.setTimeout(function () {
        feed.textContent = feedItems[feedIndex].textContent;
        feed.classList.remove("is-out");
      }, 200);
    }

    update();
    window.setInterval(update, 1000);
    if (feedItems.length > 1) window.setInterval(rotateFeed, 4500);
  }

  function initShipping() {
    var form = document.querySelector("[data-ship-form]");
    if (!form) return;
    var input = form.querySelector("[data-ship-cep]");
    var message = form.querySelector("[data-ship-msg]");
    var whatsapp = form.getAttribute("data-whatsapp") || "";

    function show(text, ok) {
      if (!message) return;
      message.hidden = false;
      message.textContent = text;
      message.classList.toggle("is-ok", !!ok);
    }

    if (input) {
      input.addEventListener("input", function () {
        var digits = input.value.replace(/\D/g, "").slice(0, 8);
        input.value = digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!input) return;
      var digits = input.value.replace(/\D/g, "");
      if (digits.length !== 8) {
        show("Digite um CEP com 8 números.", false);
        input.focus();
        return;
      }
      if (whatsapp) {
        var text = "Olá! Meu CEP é " + input.value + ". Quero consultar o frete para PAC, SEDEX e Jadlog.";
        var join = whatsapp.indexOf("?") === -1 ? "?" : "&";
        window.open(whatsapp + join + "text=" + encodeURIComponent(text), "_blank", "noopener");
        show("Abrimos o WhatsApp com o seu CEP. Se não abrir, fale pelo atendimento.", true);
      } else {
        show("Consulta de frete disponível pelo atendimento. Cadastre o WhatsApp no painel.", false);
      }
    });
  }


  function initLocation() {
    var map = document.querySelector("[data-loc-map]");
    var copyBtn = document.querySelector("[data-copy-address]");

    function copyFallback(text, done) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); done(); } catch (error) { /* ignora */ }
      document.body.removeChild(area);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var address = copyBtn.getAttribute("data-address") || "";
        function done() {
          showToast('<div><strong>Endereço copiado</strong><small>Cole no mapa ou envie para alguém.</small></div><button type="button" class="sn-toast-close" data-toast-close aria-label="Fechar">×</button>');
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(address).then(done).catch(function () { copyFallback(address, done); });
        } else {
          copyFallback(address, done);
        }
      });
    }

    if (!map) return;
    var canvas = map.querySelector("[data-map-canvas]");
    var viewport = map.querySelector(".sn-loc-map-viewport");
    var routeBtn = map.querySelector("[data-map-route]");
    var zoomIn = map.querySelector("[data-map-zoom-in]");
    var zoomOut = map.querySelector("[data-map-zoom-out]");
    var reset = map.querySelector("[data-map-reset]");
    var scale = 1;

    function apply() {
      if (!canvas) return;
      canvas.style.width = Math.round(scale * 100) + "%";
    }

    if (zoomIn) zoomIn.addEventListener("click", function () {
      scale = Math.min(1.8, scale + 0.2);
      apply();
    });
    if (zoomOut) zoomOut.addEventListener("click", function () {
      scale = Math.max(1, scale - 0.2);
      apply();
    });
    if (reset) reset.addEventListener("click", function () {
      scale = 1;
      apply();
      if (viewport) viewport.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    });
    if (routeBtn) routeBtn.addEventListener("click", function () {
      var off = map.classList.toggle("is-route-off");
      routeBtn.setAttribute("aria-pressed", off ? "false" : "true");
      routeBtn.textContent = off ? "Ver rota" : "Ocultar rota";
    });
  }


  function initHeader2() {
    var header = document.querySelector("[data-header2]");
    var site = document.querySelector(".site-header");
    var progress = document.querySelector("[data-header-progress]");
    if (!header) return;

    function update() {
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      if (progress) progress.style.width = pct + "%";
      if (site) site.classList.toggle("is-stuck", y > 8);
      header.classList.toggle("is-scrolled", y > 8);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }


  function initHours() {
    var root = document.querySelector("[data-hours]");
    if (!root) return;
    var openHour = Number(root.getAttribute("data-open-hour")) || 8;
    var closeHour = Number(root.getAttribute("data-close-hour")) || 16;
    var openDays = (root.getAttribute("data-open-days") || "1,2,3,4,5")
      .split(",")
      .map(function (value) { return Number(value); })
      .filter(function (value) { return Number.isFinite(value); });
    var arc = root.querySelector("[data-hours-arc]");
    var hand = root.querySelector("[data-hours-hand]");
    var clock = root.querySelector("[data-hours-clock]");
    var status = root.querySelector("[data-hours-status]");
    var next = root.querySelector("[data-hours-next]");
    var week = Array.prototype.slice.call(root.querySelectorAll("[data-day]"));
    var circumference = 2 * Math.PI * 48;
    var names = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

    function nowInSaoPaulo() {
      try {
        var formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Sao_Paulo",
          hour12: false,
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit"
        });
        var parts = {};
        formatter.formatToParts(new Date()).forEach(function (part) {
          parts[part.type] = part.value;
        });
        var dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        return {
          day: dayMap[parts.weekday] != null ? dayMap[parts.weekday] : 0,
          hour: Number(parts.hour) % 24,
          minute: Number(parts.minute) || 0
        };
      } catch (error) {
        var date = new Date();
        return { day: date.getDay(), hour: date.getHours(), minute: date.getMinutes() };
      }
    }

    function render() {
      var now = nowInSaoPaulo();
      var minutes = now.hour * 60 + now.minute;
      var openMinutes = openHour * 60;
      var closeMinutes = closeHour * 60;
      var isOpen = openDays.indexOf(now.day) !== -1 && minutes >= openMinutes && minutes < closeMinutes;

      root.classList.toggle("is-open", isOpen);
      root.classList.toggle("is-closed", !isOpen);

      if (clock) {
        clock.textContent = String(now.hour).padStart(2, "0") + ":" + String(now.minute).padStart(2, "0");
      }

      if (arc) {
        var length = Math.max(0, ((closeMinutes - openMinutes) / 1440) * circumference);
        arc.setAttribute("stroke-dasharray", length.toFixed(2) + " " + (circumference - length).toFixed(2));
        arc.setAttribute("stroke-dashoffset", String(-((openMinutes / 1440) * circumference).toFixed(2)));
      }

      if (hand) {
        hand.setAttribute("transform", "rotate(" + ((minutes / 1440) * 360).toFixed(2) + " 60 60)");
      }

      week.forEach(function (element) {
        var day = Number(element.getAttribute("data-day"));
        element.classList.toggle("is-open", openDays.indexOf(day) !== -1);
        element.classList.toggle("is-today", day === now.day);
      });

      if (status) {
        status.innerHTML = "<i aria-hidden=\"true\"></i>" + (isOpen ? "Aberto agora" : "Fechado agora");
      }

      if (next) {
        if (isOpen) {
          var left = closeMinutes - minutes;
          var hours = Math.floor(left / 60);
          var mins = left % 60;
          next.textContent = "Fecha em " + (hours > 0 ? hours + "h " : "") + mins + "min";
        } else {
          var offset = 0;
          var found = false;
          for (var i = 0; i <= 7; i += 1) {
            var day = (now.day + i) % 7;
            if (openDays.indexOf(day) === -1) continue;
            if (i === 0 && minutes >= openMinutes) continue;
            offset = i;
            found = true;
            break;
          }
          if (found) {
            var label = offset === 0 ? "hoje" : (offset === 1 ? "amanhã" : names[(now.day + offset) % 7]);
            next.textContent = "Abre " + label + " às " + openHour + "h";
          } else {
            next.textContent = "Consulte o atendimento";
          }
        }
      }
    }

    render();
    window.setInterval(render, 30000);
  }


  function initHero3() {
    var root = document.querySelector("[data-hero3]");
    if (!root) return;
    var track = root.querySelector("[data-hero3-track]");
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-hero3-slide]"));
    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-hero3-dot]"));
    var prev = root.querySelector("[data-hero3-prev]");
    var next = root.querySelector("[data-hero3-next]");
    var current = root.querySelector("[data-hero3-current]");
    var progress = root.querySelector("[data-hero3-progress]");
    var hud = root.querySelector(".sn-hero3-hud");
    var hudIndex = root.querySelector("[data-hero3-hud-index]");
    var hudLabel = root.querySelector("[data-hero3-hud-label]");
    if (!track || slides.length < 2) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var autoplay = root.getAttribute("data-autoplay") !== "false" && !reduce;
    var interval = Math.max(5000, Number(root.getAttribute("data-interval")) || 9000);
    var index = 0;
    var timer = null;
    var wipeTimer = null;
    if (progress) progress.style.setProperty("--hero3-interval", interval + "ms");

    function restartProgress() {
      if (!progress) return;
      progress.classList.remove("is-running");
      void progress.offsetWidth;
      if (autoplay) progress.classList.add("is-running");
    }

    function apply(nextIndex, animate, direction) {
      var previous = index;
      index = (nextIndex + slides.length) % slides.length;
      var back = direction ? direction === "prev" : index < previous;
      track.style.transform = "translate3d(-" + index * 100 + "%,0,0)";
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        if (active) {
          slide.removeAttribute("inert");
        } else {
          slide.setAttribute("inert", "");
        }
      });
      dots.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (current) current.textContent = String(index + 1).padStart(2, "0");
      if (hudIndex) hudIndex.textContent = String(index + 1).padStart(2, "0");
      if (hudLabel) {
        hudLabel.textContent = slides[index].getAttribute("data-hero3-label") || "Slide";
      }
      if (hud) {
        hud.classList.remove("is-bump");
        void hud.offsetWidth;
        hud.classList.add("is-bump");
      }
      if (animate && !reduce) {
        root.classList.toggle("is-back", back);
        root.classList.remove("is-shifting");
        void root.offsetWidth;
        root.classList.add("is-shifting");
        if (wipeTimer) window.clearTimeout(wipeTimer);
        wipeTimer = window.setTimeout(function () {
          root.classList.remove("is-shifting");
        }, 620);
      }
      restartProgress();
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    function start() {
      stop();
      root.classList.remove("is-paused");
      if (!autoplay) return;
      timer = window.setInterval(function () {
        apply(index + 1, true, "next");
      }, interval);
      if (progress) progress.classList.add("is-running");
    }

    function pause() {
      if (!autoplay) return;
      stop();
      root.classList.add("is-paused");
    }

    function resume() {
      if (!autoplay) return;
      start();
    }

    if (prev) prev.addEventListener("click", function () { apply(index - 1, true, "prev"); start(); });
    if (next) next.addEventListener("click", function () { apply(index + 1, true, "next"); start(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { apply(i, true, i < index ? "prev" : "next"); start(); });
    });

    root.addEventListener("mouseenter", pause);
    root.addEventListener("mouseleave", resume);
    root.addEventListener("focusin", pause);
    root.addEventListener("focusout", function (event) {
      if (!root.contains(event.relatedTarget)) resume();
    });
    document.addEventListener("keydown", function (event) {
      if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if (event.key === "ArrowLeft") { apply(index - 1, true, "prev"); start(); }
      if (event.key === "ArrowRight") { apply(index + 1, true, "next"); start(); }
    });

    var touchStart = null;
    root.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      touchStart = event.touches[0].clientX;
    }, { passive: true });
    root.addEventListener("touchend", function (event) {
      if (touchStart == null || !event.changedTouches.length) return;
      var delta = event.changedTouches[0].clientX - touchStart;
      touchStart = null;
      if (Math.abs(delta) < 40) return;
      apply(index + (delta < 0 ? 1 : -1), true, delta < 0 ? "next" : "prev");
      start();
    }, { passive: true });

    apply(0, false);
    start();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pause(); else resume();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) resume(); else pause();
        });
      }, { threshold: 0.15 }).observe(root);
    }
  }

  function initLaunchCountdown() {
    var root = document.querySelector("[data-launch-target]");
    if (!root) return;
    var target = Date.parse(root.getAttribute("data-launch-target") || "");
    if (!Number.isFinite(target)) return;
    var days = root.querySelector("[data-launch-days]");
    var hours = root.querySelector("[data-launch-hours]");
    var minutes = root.querySelector("[data-launch-minutes]");
    var seconds = root.querySelector("[data-launch-seconds]");

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function update() {
      var diff = target - Date.now();
      if (diff <= 0) {
        if (days) days.textContent = "00";
        if (hours) hours.textContent = "00";
        if (minutes) minutes.textContent = "00";
        if (seconds) seconds.textContent = "00";
        return;
      }
      var total = Math.floor(diff / 1000);
      if (days) days.textContent = String(Math.floor(total / 86400));
      if (hours) hours.textContent = pad(Math.floor((total % 86400) / 3600));
      if (minutes) minutes.textContent = pad(Math.floor((total % 3600) / 60));
      if (seconds) seconds.textContent = pad(total % 60);
    }

    update();
    window.setInterval(update, 1000);
  }

  function initHeroCats() {
    var input = document.querySelector("[data-hero-cat-filter]");
    var grid = document.querySelector("[data-hero-cat-grid]");
    if (!input || !grid) return;
    var chips = Array.prototype.slice.call(grid.querySelectorAll("[data-cat-label]"));
    var empty = document.querySelector("[data-hero-cat-empty]");

    function normalize(value) {
      return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function filter() {
      var query = normalize(input.value.trim());
      var visible = 0;
      chips.forEach(function (chip) {
        var match = !query || normalize(chip.getAttribute("data-cat-label")).indexOf(query) !== -1;
        chip.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    input.addEventListener("input", filter);
    filter();
  }

  function safeInit(fn, label) {
    try { fn(); } catch (e) { if (window.console && console.warn) console.warn("init " + label + " falhou:", e); }
  }

  function initCouponBanner() {
    var copyButtons = document.querySelectorAll("[data-coupon-copy]");
    var useButtons = document.querySelectorAll("[data-coupon-use]");
    if (!copyButtons.length && !useButtons.length) return;
    var slug = storeSlug();

    copyButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var code = (button.getAttribute("data-code") || "").trim();
        if (!code) return;
        function done() {
          showToast('<div><strong>Cupom copiado!</strong><small>' + escapeHtml(code) + "</small></div><button type=\"button\" class=\"sn-toast-close\" data-toast-close aria-label=\"Fechar\">×</button>", { timeout: 2600 });
          confirmButton(button);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(done, done);
        } else {
          done();
        }
      });
    });

    useButtons.forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        var code = (button.getAttribute("data-code") || "").trim();
        var url = button.getAttribute("data-cart-url") || "/cart";
        try {
          if (code) window.localStorage.setItem("ip_coupon_" + slug, code.toUpperCase());
        } catch (error) {
          // armazenamento indisponível
        }
        window.location.href = url;
      });
    });
  }

  // Fecha a tela de abertura primeiro e isola cada módulo: um erro não trava a loja nem a tela de boot.
  safeInit(initBootLoader, "boot");
  safeInit(function () { document.querySelectorAll("[data-hero-carousel]").forEach(initHero); }, "hero");
  safeInit(function () { document.querySelectorAll("[data-countdown]").forEach(initCountdown); }, "countdown");
  safeInit(initHeroTech, "heroTech");
  safeInit(initHero3, "hero3");
  safeInit(initLaunchCountdown, "launchCountdown");
  safeInit(initHeroCats, "heroCats");
  safeInit(initHeader2, "header2");
  safeInit(initDrop, "drop");
  safeInit(initShipping, "shipping");
  safeInit(initLocation, "location");
  safeInit(initHours, "hours");
  safeInit(initDockSearch, "dockSearch");
  safeInit(initNav, "nav");
  safeInit(initAddToCart, "addToCart");
  safeInit(initBuyNow, "buyNow");
  safeInit(initCartPage, "cartPage");
  safeInit(initLiveOffers, "liveOffers");
  safeInit(initSocialProof, "socialProof");
  safeInit(initReveal, "reveal");
  safeInit(initGallery, "gallery");
  safeInit(initNewsletter, "newsletter");
  safeInit(initWhatsAppStatus, "whatsappStatus");
  safeInit(initLivePulse, "livePulse");
  safeInit(initRipple, "ripple");
  safeInit(initCarousels, "carousels");
  safeInit(initAtacadoExpress, "atacadoExpress");
  safeInit(initCouponBanner, "couponBanner");
  safeInit(updateBadges, "badges");
})();
