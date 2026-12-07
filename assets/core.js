/* =========================================================
   Technotronika — shared interactions
   ========================================================= */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;

  /* ---------- header state ---------- */
  var header = doc.querySelector('[data-header]');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- UTC clock ---------- */
  var clocks = doc.querySelectorAll('[data-clock]');
  if (clocks.length) {
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var tick = function () {
      var d = new Date();
      var v = pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds()) + ' UTC';
      clocks.forEach(function (el) { el.textContent = v; });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
      revealItems.forEach(function (el) { io.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- mobile navigation ---------- */
  var navToggle = doc.querySelector('[data-nav-toggle]');
  var mnav = doc.querySelector('[data-mobile-nav]');
  function setNav(open) {
    if (!mnav || !navToggle) return;
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    var root = doc.documentElement;
    var sbw = open ? window.innerWidth - root.clientWidth : 0;
    body.classList.toggle('is-locked', open);
    if (open) {
      root.style.setProperty('--sbw', (sbw > 0 ? sbw : 0) + 'px');
    } else {
      root.style.removeProperty('--sbw');
    }
    if (open) {
      var first = mnav.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }
  }
  if (navToggle && mnav) {
    navToggle.addEventListener('click', function () {
      setNav(!mnav.classList.contains('is-open'));
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target.closest('[data-nav-close]')) setNav(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mnav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- current year ---------- */
  doc.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
