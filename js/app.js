/**
 * ZOTAF INVESTMENT LIMITED — SITE LOGIC
 * Reads window.ZOTAF_DATA (js/data.js) and renders every price/product
 * on the page. No prices or contact details are hard-coded here.
 */
(function () {
  'use strict';

  var CONFIG = window.ZOTAF_DATA;
  var STORAGE_KEY = 'zotaf_cart_v1';

  // ===================== HELPERS =====================
  function formatMoney(amount, currency) {
    try {
      return new Intl.NumberFormat(currency === 'NGN' ? 'en-NG' : 'en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0
      }).format(amount);
    } catch (e) {
      return currency + ' ' + amount;
    }
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat('en-NG', { dateStyle: 'long' }).format(new Date(iso));
    } catch (e) {
      return iso;
    }
  }

  function getProduct(id) {
    return CONFIG.products.find(function (p) { return p.id === id; });
  }

  var ICONS = {
    fuels: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 4h8a1 1 0 0 1 1 1v15H4V5a1 1 0 0 1 1-1zm1 2v6h6V6H6zm12.8 2.4 1.9 1.9c.6.6.9 1.3.9 2.1V17a2 2 0 0 1-4 0v-3a1 1 0 0 0-1-1h-.6v-2h.6c.6 0 1.2.1 1.7.4l-.8-2.6 1.3-.4zM4 18h10v2H4v-2z"/></svg>',
    gas: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2c4 5-6 7-6 14a6 6 0 0 0 12 0c0-3-2-4.5-2-8-2 2-3 2-4-6z"/></svg>',
    petrochemicals: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="m12 2 8.7 5v10L12 22l-8.7-5V7L12 2zm0 2.3L5.3 8v8L12 19.7 18.7 16V8L12 4.3zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>'
  };

  var CATEGORY_LABELS = { fuels: 'Fuels', gas: 'Gas', petrochemicals: 'Petrochemicals' };

  // ===================== CART STATE =====================
  var cart = loadCart();

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      /* localStorage unavailable (private mode / quota) — cart just won't persist */
    }
  }

  function cartCount() {
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }

  // ===================== RENDER: HERO MANIFEST =====================
  function renderHeroManifest() {
    var el = document.getElementById('heroManifest');
    if (!el) return;
    var badges = CONFIG.products.map(function (p) {
      return '<span class="stencil-badge">' + p.code + '</span>';
    }).join('');
    el.innerHTML = '<span class="manifest-label">Currently supplying</span>' + badges;
  }

  // ===================== RENDER: TICKER =====================
  function renderTicker() {
    var el = document.getElementById('priceTicker');
    if (!el) return;
    var items = CONFIG.products.map(function (p) {
      return '<span class="ticker-item"><span class="stencil-badge stencil-badge-sm">' + p.code + '</span><span class="val">' +
        formatMoney(p.price, p.currency) + ' / ' + p.unit + '</span></span>';
    }).join('');
    el.innerHTML = items + items; // duplicated for a seamless CSS marquee loop
  }

  // ===================== RENDER: PRICE BOARD =====================
  function renderPriceBoard() {
    var el = document.getElementById('priceBoard');
    if (!el) return;
    el.innerHTML = CONFIG.products.map(function (p) {
      return (
        '<div class="price-row">' +
          '<div class="price-row-name">' +
            '<span class="stencil-badge">' + p.code + '</span>' +
            '<span class="full-name">' + p.name + '</span>' +
          '</div>' +
          '<div class="price-row-value">' +
            '<span class="amount">' + formatMoney(p.price, p.currency) + '</span>' +
            '<span class="per-unit">per ' + p.unit + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var stamp = document.getElementById('priceUpdated');
    if (stamp) {
      stamp.textContent = formatDate(CONFIG.lastUpdated);
      stamp.setAttribute('datetime', CONFIG.lastUpdated);
    }
  }

  // ===================== RENDER: PRODUCT GRID =====================
  var currentFilter = 'all';

  function renderProducts() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;
    var list = CONFIG.products.filter(function (p) {
      return currentFilter === 'all' || p.category === currentFilter;
    });

    grid.innerHTML = list.map(function (p) {
      var icon = ICONS[p.category] || ICONS.fuels;
      return (
        '<article class="product-card" data-product-id="' + p.id + '">' +
          '<div class="card-top">' +
            '<div class="icon-wrap">' + icon + '</div>' +
            '<span class="stencil-badge">' + p.code + '</span>' +
          '</div>' +
          '<p class="category-label">' + CATEGORY_LABELS[p.category] + '</p>' +
          '<h3>' + p.name + '</h3>' +
          '<p class="desc">' + p.description + '</p>' +
          '<div class="price-line">' +
            '<span class="amount">' + formatMoney(p.price, p.currency) + '</span> ' +
            '<span class="per-unit">per ' + p.unit + '</span>' +
          '</div>' +
          '<p class="min-order">Minimum order: ' + p.minOrder + '</p>' +
          '<div class="card-actions">' +
            '<div class="stepper" role="group" aria-label="Quantity for ' + p.name + '">' +
              '<button type="button" class="qty-dec" aria-label="Decrease quantity">&minus;</button>' +
              '<input type="number" inputmode="numeric" class="qty-input" value="1" min="1" max="999999" aria-label="Quantity in ' + p.unit + '">' +
              '<button type="button" class="qty-inc" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button type="button" class="btn-add" data-add="' + p.id + '">Add to request</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initFilters() {
    var wrap = document.getElementById('filterChips');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      wrap.querySelectorAll('.chip').forEach(function (c) {
        var active = c === btn;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderProducts();
    });
  }

  function initProductGrid() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.product-card');
      if (!card) return;
      var input = card.querySelector('.qty-input');

      if (e.target.closest('.qty-inc')) {
        input.value = Math.max(1, (parseInt(input.value, 10) || 1) + 1);
      } else if (e.target.closest('.qty-dec')) {
        input.value = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
      } else if (e.target.closest('[data-add]')) {
        var btn = e.target.closest('[data-add]');
        var id = btn.dataset.add;
        var qty = Math.max(1, parseInt(input.value, 10) || 1);
        cart[id] = (cart[id] || 0) + qty;
        saveCart();
        updateBadge();
        renderCart();
        flashAdded(btn);
      }
    });

    grid.addEventListener('change', function (e) {
      if (e.target.classList.contains('qty-input')) {
        e.target.value = Math.max(1, parseInt(e.target.value, 10) || 1);
      }
    });
  }

  function flashAdded(btn) {
    var original = btn.textContent;
    btn.textContent = 'Added';
    btn.classList.add('is-added');
    btn.disabled = true;
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('is-added');
      btn.disabled = false;
    }, 900);
  }

  // ===================== CART / DRAWER RENDERING =====================
  function updateBadge() {
    var badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = String(cartCount());
  }

  function renderCart() {
    var list = document.getElementById('cartList');
    var subtotalsEl = document.getElementById('cartSubtotals');
    if (!list || !subtotalsEl) return;

    var ids = Object.keys(cart).filter(function (id) { return cart[id] > 0; });

    if (ids.length === 0) {
      list.innerHTML =
        '<div class="cart-empty">' +
          '<svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 4H5v2h2l3.6 7.6-1.4 2.5A2 2 0 0 0 11 19h9v-2h-9l1.1-2h7a1 1 0 0 0 .9-.6l3-6-1.8-1L18.3 11H9.4L6.9 5.6A1 1 0 0 0 6 5H4v2h2zM7 20a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>' +
          '<p>Your request list is empty.<br>Add products from the marketplace to get started.</p>' +
        '</div>';
      subtotalsEl.innerHTML = '';
      return;
    }

    var subtotals = {};

    list.innerHTML = ids.map(function (id) {
      var p = getProduct(id);
      if (!p) return '';
      var qty = cart[id];
      var lineTotal = p.price * qty;
      subtotals[p.currency] = (subtotals[p.currency] || 0) + lineTotal;

      return (
        '<div class="cart-item">' +
          '<div>' +
            '<div class="cart-item-name">' + p.name + '</div>' +
            '<div class="cart-item-meta">' + formatMoney(p.price, p.currency) + ' &times; ' + qty + ' ' + p.unit + ' = ' + formatMoney(lineTotal, p.currency) + '</div>' +
          '</div>' +
          '<div class="cart-item-qty">' + qty + ' ' + p.unit + '</div>' +
          '<button type="button" class="cart-item-remove" data-remove="' + id + '" aria-label="Remove ' + p.name + ' from request">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    subtotalsEl.innerHTML = Object.keys(subtotals).map(function (cur) {
      return '<div class="subtotal-row"><span>Subtotal (' + cur + ')</span><strong>' + formatMoney(subtotals[cur], cur) + '</strong></div>';
    }).join('') + '<p class="drawer-note" style="text-align:left;margin-top:4px;">Currencies are kept separate and are never combined into one total.</p>';
  }

  function initCartList() {
    var list = document.getElementById('cartList');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-remove]');
      if (!btn) return;
      delete cart[btn.dataset.remove];
      saveCart();
      updateBadge();
      renderCart();
    });
  }

  // ===================== DRAWER OPEN / CLOSE =====================
  var lastFocusedEl = null;

  function openDrawer() {
    var drawer = document.getElementById('requestDrawer');
    var overlay = document.getElementById('drawerOverlay');
    if (!drawer || !overlay) return;
    lastFocusedEl = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(function () {
      overlay.classList.add('is-visible');
      drawer.classList.add('is-open');
    });
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    renderCart();
    var firstInput = document.getElementById('custName');
    if (firstInput) firstInput.focus();
  }

  function closeDrawer() {
    var drawer = document.getElementById('requestDrawer');
    var overlay = document.getElementById('drawerOverlay');
    if (!drawer || !overlay) return;
    overlay.classList.remove('is-visible');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    setTimeout(function () { overlay.hidden = true; }, 300);
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function initDrawer() {
    var openBtn = document.getElementById('openDrawerBtn');
    var closeBtn = document.getElementById('closeDrawerBtn');
    var overlay = document.getElementById('drawerOverlay');
    var drawer = document.getElementById('requestDrawer');
    if (!drawer) return;

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var focusables = drawer.querySelectorAll('button, input, a[href]');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  // ===================== WHATSAPP MESSAGE =====================
  function buildWhatsappMessage(name, company, location) {
    var ids = Object.keys(cart).filter(function (id) { return cart[id] > 0; });
    var lines = [];
    lines.push('New product request — ' + CONFIG.companyName);
    lines.push('');
    lines.push('Items:');

    var subtotals = {};
    ids.forEach(function (id) {
      var p = getProduct(id);
      if (!p) return;
      var qty = cart[id];
      var lineTotal = p.price * qty;
      subtotals[p.currency] = (subtotals[p.currency] || 0) + lineTotal;
      lines.push('- ' + p.name + ' (' + p.code + '): ' + qty + ' ' + p.unit + ' @ ' + formatMoney(p.price, p.currency) + ' = ' + formatMoney(lineTotal, p.currency));
    });

    lines.push('');
    Object.keys(subtotals).forEach(function (cur) {
      lines.push('Subtotal (' + cur + '): ' + formatMoney(subtotals[cur], cur));
    });

    lines.push('');
    lines.push('Name: ' + name);
    if (company) lines.push('Company: ' + company);
    lines.push('Delivery location: ' + location);
    lines.push('');
    lines.push('Note: prices are indicative and confirmed by Zotaf before dispatch.');

    return lines.join('\n');
  }

  function initRequestForm() {
    var form = document.getElementById('requestForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var ids = Object.keys(cart).filter(function (id) { return cart[id] > 0; });
      if (ids.length === 0) {
        alert('Your request list is empty. Add at least one product before sending.');
        return;
      }

      var nameEl = document.getElementById('custName');
      var companyEl = document.getElementById('custCompany');
      var locationEl = document.getElementById('custLocation');

      var name = nameEl.value.trim();
      var company = companyEl.value.trim();
      var location = locationEl.value.trim();

      if (!name || !location) {
        form.reportValidity();
        return;
      }

      var message = buildWhatsappMessage(name, company, location);
      var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // ===================== MOBILE NAV =====================
  function initNavToggle() {
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===================== SCROLL REVEAL =====================
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  // ===================== STATIC CONTENT FROM CONFIG =====================
  function initStaticContent() {
    var waGeneric = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' +
      encodeURIComponent('Hello ' + CONFIG.companyName + ', I would like to enquire about your products.');
    ['heroWhatsapp', 'bandWhatsapp', 'contactWhatsapp'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.href = waGeneric;
    });

    var phone = document.getElementById('contactPhone');
    if (phone) {
      phone.textContent = CONFIG.phone;
      phone.href = 'tel:' + CONFIG.phone.replace(/[^+\d]/g, '');
    }

    var email = document.getElementById('contactEmail');
    if (email) {
      email.textContent = CONFIG.email;
      email.href = 'mailto:' + CONFIG.email;
    }

    var address = document.getElementById('contactAddress');
    if (address) address.textContent = CONFIG.address;

    var mapFrame = document.getElementById('mapFrame');
    if (mapFrame) {
      mapFrame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.address) + '&output=embed';
    }

    var cac = document.getElementById('cacNumber');
    if (cac) cac.textContent = CONFIG.compliance.cacNumber;

    var nmdpra = document.getElementById('nmdpraLicence');
    if (nmdpra) nmdpra.textContent = CONFIG.compliance.nmdpraLicence;

    var depotList = document.getElementById('depotList');
    if (depotList) {
      depotList.innerHTML = CONFIG.compliance.depots.map(function (d) { return '<li>' + d + '</li>'; }).join('');
    }

    var year = document.getElementById('footerYear');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  // ===================== INIT =====================
  document.addEventListener('DOMContentLoaded', function () {
    initStaticContent();
    renderHeroManifest();
    renderTicker();
    renderPriceBoard();
    renderProducts();
    initFilters();
    initProductGrid();
    initCartList();
    initDrawer();
    initRequestForm();
    initNavToggle();
    initReveal();
    updateBadge();
    renderCart();
  });
})();
