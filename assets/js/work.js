/* Small script for the work pages (/work/<slug>/): phone menu, and one video at a time.
   Everything else on these pages is plain HTML, so they also work without JavaScript. */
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
  document.addEventListener('play', function (e) {
    document.querySelectorAll('video').forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);
})();
