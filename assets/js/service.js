/* Service pages (/ai-ads/, made by tools/seo-build.js): phone menu, header over the hero, and the wall of loops.
   The page itself is plain HTML, so it also works without JavaScript. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('nav'), header = document.querySelector('.site-header');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? (EN ? 'Close menu' : 'סגירת תפריט') : (EN ? 'Open menu' : 'פתיחת תפריט'));
    nav.classList.toggle('open', open); header.classList.toggle('menu-open', open);
  });
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Loops play only while they are shown and on screen; reduced motion starts them paused */
  var btn = document.getElementById('heroPause'), videos = [].slice.call(document.querySelectorAll('.svc-hero video'));
  var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches, onScreen = true;
  function sync() {
    btn.setAttribute('aria-pressed', String(paused));
    btn.querySelector('.sr').textContent = paused ? (EN ? 'Play background videos' : 'הפעלת הסרטונים ברקע') : (EN ? 'Pause background videos' : 'עצירת הסרטונים ברקע');
    videos.forEach(function (v) {
      if (paused || !onScreen || !v.offsetParent) v.pause(); else v.play().catch(function () {});
    });
  }
  btn.addEventListener('click', function () { paused = !paused; sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; sync(); }).observe(document.querySelector('.svc-hero'));
  }
  sync();
})();
