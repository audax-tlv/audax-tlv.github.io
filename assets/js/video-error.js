/* A message over a video that did not load (no connection, missing file, or nothing arriving for a while), with a retry button.
   One file for all pages: the player and work view on the home page, and the work pages. Decorative videos (aria-hidden) are skipped. */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var MSG = EN ? 'The video didn’t load' : 'הסרטון לא נטען', AGAIN = EN ? 'Try again' : 'לנסות שוב';
  var WAIT = 15000;             // ms without any new data before we call it stuck
  var notes = new Map(), timers = new WeakMap();

  /* The video can still change size after the message is up (its cover picture arrives late) */
  var sizes = window.ResizeObserver && new ResizeObserver(function (list) {
    list.forEach(function (e) { if (notes.has(e.target)) place(e.target, notes.get(e.target)); });
  });

  function ours(v) { return v && v.tagName === 'VIDEO' && v.getAttribute('aria-hidden') !== 'true'; }
  function place(v, n) {
    n.style.left = v.offsetLeft + 'px'; n.style.top = v.offsetTop + 'px';
    n.style.width = v.offsetWidth + 'px'; n.style.height = v.offsetHeight + 'px';
  }
  function hide(v) {
    clearTimeout(timers.get(v));
    if (notes.has(v)) { notes.get(v).remove(); notes.delete(v); if (sizes) sizes.unobserve(v); }
  }
  function show(v) {
    clearTimeout(timers.get(v));
    if (notes.has(v) || !v.isConnected || !v.getAttribute('src')) return;
    var n = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button');
    n.className = 'video-error'; n.setAttribute('role', 'alert');
    p.textContent = MSG; b.type = 'button'; b.className = 'btn btn-small'; b.textContent = AGAIN;
    b.addEventListener('click', function () {
      var at = v.currentTime;
      hide(v);
      v.load();
      if (at) v.addEventListener('loadedmetadata', function () { v.currentTime = at; }, { once: true });
      v.play().catch(function () {});
      v.focus();
    });
    n.appendChild(p); n.appendChild(b);
    v.after(n); notes.set(v, n); place(v, n);
    if (sizes) sizes.observe(v);
  }
  function watch(v) {
    clearTimeout(timers.get(v));
    timers.set(v, setTimeout(function () { if (!v.paused && v.readyState < 3) show(v); }, WAIT));
  }
  function on(type, fn) { document.addEventListener(type, function (e) { if (ours(e.target)) fn(e.target); }, true); }
  on('error', show);
  on('play', watch); on('waiting', watch);
  on('progress', function (v) { if (!v.paused && v.readyState < 3) watch(v); });
  on('playing', hide); on('emptied', hide); on('canplay', hide);
  addEventListener('resize', function () {
    notes.forEach(function (n, v) { if (v.isConnected) place(v, n); else notes.delete(v); });
  });
})();
