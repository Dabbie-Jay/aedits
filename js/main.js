// AEDITS — shared helpers used on every public page
(function () {
  var CONFIG = window.AEDITS_CONFIG || {};

  window.AEDITS = {
    config: CONFIG,
    projects: Array.isArray(window.AEDITS_PROJECTS) ? window.AEDITS_PROJECTS : [],

    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },

    // Pages show a small preview from images/thumbs/ where there is one, and
    // fall back to the full image (new dashboard uploads have no preview)
    thumb: function (src) {
      return String(src).replace(/^images\/(projects\/.+\.jpg)$/, 'images/thumbs/$1');
    },

    thumbAttrs: function (src) {
      var esc = window.AEDITS.esc;
      return 'src="' + esc(window.AEDITS.thumb(src)) + '" data-full="' + esc(src) + '" decoding="async" ' +
        'onerror="this.onerror=null;this.src=this.getAttribute(\'data-full\')"';
    },

    categoryLabel: function (id) {
      var cats = CONFIG.categories || [];
      for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].label;
      return id ? id.charAt(0).toUpperCase() + id.slice(1) : '';
    },

    tileClass: function (id) {
      return ['branding', 'social', 'print', 'packaging'].indexOf(id) > -1 ? id : 'other';
    },

    // One-line descriptions for each category
    catDesc: {
      branding: 'Logos and brand identities',
      social: 'Campaigns and social media',
      print: 'Posters, flyers and print',
      packaging: 'Labels and product packaging'
    },

    inCategory: function (id) {
      return window.AEDITS.projects.filter(function (p) { return p.category === id; });
    },

    // The project shown for a category in Selected work: the one marked
    // featured, or the first in the category if none is marked
    featuredIn: function (id) {
      var list = window.AEDITS.inCategory(id);
      return list.filter(function (p) { return p.featured; })[0] || list[0] || null;
    }
  };

  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) menuBtn.click();
    });
  }

  // Fill email and social links from config
  document.querySelectorAll('[data-config-email]').forEach(function (a) {
    if (!CONFIG.email) { a.hidden = true; return; }
    a.href = 'mailto:' + CONFIG.email;
    a.textContent = CONFIG.email;
  });
  ['instagram', 'behance', 'whatsapp'].forEach(function (key) {
    document.querySelectorAll('[data-config-link="' + key + '"]').forEach(function (a) {
      if (CONFIG[key]) a.href = CONFIG[key]; else a.hidden = true;
    });
  });

  // Links to sections on the same page jump there instantly, and the
  // section fades in so the jump feels soft rather than abrupt
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    var id = a.getAttribute('href').slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    history.pushState(null, '', '#' + id);
    target.classList.remove('arrive');
    void target.offsetWidth;
    target.classList.add('arrive');
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
