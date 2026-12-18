/* Gerhard et Molliat SA — scripts communs */
(function () {
  'use strict';

  // Année du pied de page
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // En-tête : ombre au défilement
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.nav ul');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Apparition au défilement
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Filtres du portfolio
  var filterBtns = document.querySelectorAll('.filters button');
  var projects = document.querySelectorAll('.grid-projects .project');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      projects.forEach(function (p) {
        p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f);
      });
    });
  });

  // Lightbox
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbTitle = lb.querySelector('.lb-caption strong');
    var lbText = lb.querySelector('.lb-caption span');
    var current = [], idx = 0, title = '';
    function show() {
      lbImg.src = current[idx].src;
      lbImg.alt = current[idx].alt;
      lbTitle.textContent = title;
      lbText.textContent = current[idx].alt + ' (' + (idx + 1) + '/' + current.length + ')';
    }
    function open(card, start) {
      var data = JSON.parse(card.dataset.images);
      current = data; idx = start || 0; title = card.querySelector('h3').textContent;
      show(); lb.classList.add('open'); document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    function step(d) { idx = (idx + d + current.length) % current.length; show(); }
    document.querySelectorAll('.project[data-images]').forEach(function (card) {
      card.addEventListener('click', function () { open(card, 0); });
    });
