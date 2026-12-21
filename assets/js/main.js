(function () {
  'use strict';
  var S = window.SITE;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var meta = {};

  /* Language: pages under /en/ set lang="en" and data-root="../" on <html> */
  var EN = document.documentElement.lang === 'en';
  /* Opening a work changes the address to /work/<slug>/ without leaving this page, so every path is made absolute first */
  var R = new URL(document.documentElement.getAttribute('data-root') || '.', location.href).href;
  var BASE = new URL('.', location.href).pathname;   // '/' or '/en/'
  document.querySelectorAll('img[src]').forEach(function (i) { if (!i.complete || !i.naturalWidth) i.src = i.src; });
  document.querySelectorAll('a[href]').forEach(function (a) { if (a.getAttribute('href').charAt(0) !== '#') a.href = a.href; });
  var HOME_TITLE = document.title;
  var T = EN ? {
    one: 'one video', many: ' videos', watch: 'Watch: ',
    heroPlay: 'Play background videos', heroPause: 'Pause background videos',
    play: 'Play', pause: 'Pause', menuOpen: 'Open menu', menuClose: 'Close menu',
    sec: { a: 'Animation', s: 'Spec ad', f: 'Short film' }, specNote: 'Self-initiated, not commissioned by the brand.'
  } : {
    one: 'סרטון אחד', many: ' סרטונים', watch: 'צפייה: ',
    heroPlay: 'הפעלת הסרטונים ברקע', heroPause: 'עצירת הסרטונים ברקע',
    play: 'הפעלה', pause: 'עצירה', menuOpen: 'פתיחת תפריט', menuClose: 'סגירת תפריט',
    sec: { a: 'אנימציה', s: 'פרסומת קונספט', f: 'סרט קצר' }, specNote: 'ביוזמתי, לא בהזמנת המותג.'
  };

  /* English texts live in data.en.js as overrides keyed by id, so order and videos stay in one place */
  var L = EN && window.SITE_EN;
  if (L) {
    S.clients.concat(S.spec, S.anims || []).forEach(function (p) {
      var o = L.projects[p.id] || {};
      if (o.name) p.name = o.name;
      if (o.tag) p.tag = o.tag;
      if (o.about) p.about = o.about;
      if (o.award) p.award = o.award;
      if (o.photos && p.photos) p.photos.forEach(function (ph, i) { if (o.photos[i]) ph.caption = o.photos[i]; });
      p.groups.forEach(function (g, gi) {
        if (g.title && L.groups[g.title]) g.title = L.groups[g.title];
        /* o.groups (optional): per-group texts by order, for groups that are events */
        var og = o.groups && o.groups[gi];
        if (og) {
          if (og.title) g.title = og.title;
          if (og.about) g.about = og.about;
          if (og.photos && g.photos) g.photos.forEach(function (ph, i) { if (og.photos[i]) ph.caption = og.photos[i]; });
        }
        g.videos.forEach(function (v) { if (L.videos[v.id]) v.title = L.videos[v.id]; });
      });
    });
    S.films.forEach(function (f) { var o = L.films[f.id]; if (o) { f.title = o.title; f.tag = o.tag; if (o.about) f.about = o.about; } });
    S.process = L.process;
    if (L.adarenaNote) S.adarenaNote = L.adarenaNote;
  }

  /* Client logos: white on transparent, all on the same 1772x424 canvas */
  var LOGOS = {
    snips: 'Snips', particle: 'Particle', maison: 'Maison du Miel', sacara: 'SACARA',
    nooshka: 'Studio Nooshka', deel: 'Deel', legeneral: 'Le Général', shani: 'Shani Skin Care',
    adarena: 'AdArena', raindrop: 'Raindrop Production', inbal: 'ענבל', runi: 'Reichman University'
  };
  /* Logo strip: files in media/logos/strip are trimmed to the artwork, and each gets
     its own display size [width, height] so all look about equally big (tools/strip-logos.py) */
  var STRIP = {
    snips: [120, 43], particle: [205, 19], maison: [190, 24], nooshka: [95, 50],
    shani: [183, 46], legeneral: [174, 31], adarena: [141, 37], raindrop: [130, 40], inbal: [128, 36],
    sacara: [190, 29], deel: [114, 40], runi: [103, 62]
  };
  /* Trimmed logo with its balanced size; used by the strip and the client cards */
  function stripImg(key) {
    var sz = STRIP[key];
    var img = el('img', { src: R + 'media/logos/strip/' + key + '.png?v=' + S.version, alt: LOGOS[key], class: 'logo', width: sz[0], height: sz[1] });
    img.style.setProperty('--w', sz[0] + 'px');
    img.style.setProperty('--h', sz[1] + 'px');
    return img;
  }

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function logoImg(key, extra) {
    if (!LOGOS[key]) return null;
    return el('img', { src: R + 'media/logos/' + key + '.png?v=' + S.version, alt: LOGOS[key], class: ('logo ' + (extra || '')).trim(), width: 600, height: 144, loading: 'lazy' });
  }
  function poster(id) { return R + 'media/posters/' + id + '.webp?v=' + S.version; }
  /* Picture shown inside the player before a video plays: horizontal videos get a horizontal frame
     (media/posters-wide), so they open at their real shape and not as a tall picture between black bars */
  function playerPoster(id) {
    return meta[id] && meta[id].landscape ? R + 'media/posters-wide/' + id + '.webp?v=' + S.version : poster(id);
  }
  function allVideos(p) { return p.groups.reduce(function (a, g) { return a.concat(g.videos); }, []); }
  function fmtDur(s) { if (!s) return ''; s = Math.round(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function plural(n) { return n === 1 ? T.one : n + T.many; }
  var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';

  /* Lookup: video id -> { brand, title } */
  var TITLES = {};
  S.clients.concat(S.spec, S.anims || []).forEach(function (p) {
    allVideos(p).forEach(function (v) {
      var t = v.title === p.name ? '' : v.title;
      if (t.indexOf(p.name + ' · ') === 0) t = t.slice(p.name.length + 3);
      TITLES[v.id] = { brand: p.name, title: t };
    });
  });
  S.films.forEach(function (f) { TITLES[f.id] = { brand: '', title: f.title }; });
  function label(id) {
    var t = TITLES[id]; if (!t) return '';
    return [t.brand, t.title].filter(Boolean).join(' · ');
  }
  /* Caption with each part isolated so mixed Hebrew/English keeps its order */
  function captionNodes(id) {
    var t = TITLES[id] || {}, out = [];
    [t.brand, t.title].filter(Boolean).forEach(function (s, i) {
      if (i) out.push(document.createTextNode(' · '));
      out.push(el('bdi', { text: s }));
    });
    return out;
  }

  /* ---------- Contact links ---------- */
  function wireContacts() {
    var c = S.contact;
    document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
      if (c.whatsapp) { a.href = 'https://wa.me/' + c.whatsapp; a.target = '_blank'; a.rel = 'noopener'; }
    });
    document.querySelectorAll('[data-email]').forEach(function (a) { if (c.email) a.href = 'mailto:' + c.email; });
    document.querySelectorAll('[data-instagram]').forEach(function (a) {
      if (c.instagram) { a.href = c.instagram; a.target = '_blank'; a.rel = 'noopener'; }
    });
  }

  /* ---------- Hero wall ---------- */
  var heroVideos = [];
  var heroPaused = reduceMotion;
  function buildHero() {
    var wall = $('#heroWall');
    S.hero.forEach(function (id) {
      var v = el('video', { muted: '', loop: '', playsinline: '', preload: 'none', poster: R + 'media/hero/' + id + '.webp', 'aria-hidden': 'true' });
      v.muted = true;
      v.src = R + 'media/hero/' + id + '.mp4';
      heroVideos.push(v);
      wall.appendChild(el('button', {
        class: 'tile', 'data-label': (TITLES[id] || {}).brand || label(id), 'aria-label': T.watch + label(id),
        onclick: function () { openPlayer(id); }
      }, [v]));
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !heroPaused) e.target.play().catch(function () {});
        else e.target.pause();
      });
    }, { threshold: 0.1 });
    heroVideos.forEach(function (v) { io.observe(v); });

    var btn = $('#heroPause');
    function sync() {
      btn.setAttribute('aria-pressed', String(heroPaused));
      btn.querySelector('.sr').textContent = heroPaused ? T.heroPlay : T.heroPause;
    }
    btn.addEventListener('click', function () {
      heroPaused = !heroPaused;
      heroVideos.forEach(function (v) { heroPaused ? v.pause() : v.play().catch(function () {}); });
      sync();
    });
    sync();
  }

  /* ---------- Logos ---------- */
  /* Endless strip: the logo set is repeated so the loop has no visible seam;
     copies after the first are hidden from screen readers. */
  function buildLogos() {
    var track = $('#logos');
    /* SACARA and Deel removed from the strip (Barak, 2.12.2026); they stay as client cards */
    var keys = ['snips', 'particle', 'maison', 'nooshka', 'shani', 'legeneral', 'adarena', 'raindrop', 'inbal'];
    /* Reichman removed from the strip (Barak, 9.12.2026); it stays as a client card */
    for (var copy = 0; copy < 4; copy++) {
      keys.forEach(function (k) {
        var img = stripImg(k);
        img.loading = 'eager';   // lazy images far outside the strip's view may never load
        if (copy) img.alt = '';
        track.appendChild(el('li', copy ? { 'aria-hidden': 'true' } : null, [img]));
      });
    }
    var btn = $('#marqueeToggle');
    btn.addEventListener('click', function () {
      var paused = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? T.play : T.pause;
      track.parentNode.classList.toggle('paused', paused || document.documentElement.hasAttribute('data-a11y-motion'));
      track.parentNode.classList.toggle('paused-by-user', paused);
    });
  }

  /* ---------- Cards ---------- */
  function clientCard(p, big) {
    var vids = allVideos(p);
    var media = el('div', { class: 'card-media' });
    /* p.cover (optional) picks which videos' frames show on the card; default = first ones */
    var cover = p.cover || vids.map(function (v) { return v.id; });
    cover.slice(0, big ? 3 : 1).forEach(function (id) {
      media.appendChild(el('img', { src: poster(id), alt: '', loading: 'lazy' }));
    });
    /* p.coverImage (optional): one horizontal image (media/posters/<name>.webp) for the whole card */
    if (p.coverImage) {
      media.innerHTML = '';
      media.appendChild(el('img', { src: poster(p.coverImage), alt: '', loading: 'lazy' }));
    }
    /* p.coverPos (optional): which part of the cover image shows when the card crops it, e.g. 'center bottom' */
    if (p.coverPos) media.querySelectorAll('img').forEach(function (i) {
      i.style.setProperty('--pos', p.coverPos);
      /* p.coverPosPhone (optional): on small cards the logo sits higher, so the cover can move up */
      if (p.coverPosPhone) i.style.setProperty('--pos-phone', p.coverPosPhone);
    });
    var name = p.logo ? stripImg(p.logo) : el('span', { class: 'card-name', text: p.name });
    if (p.logo) {
      name.loading = 'lazy';
      /* Bold, compact logos read bigger on the cards: shrink them a little */
      var CARD_FIX = { snips: .93, deel: .82, nooshka: .95, legeneral: .9, sacara: .86 };
      if (CARD_FIX[p.logo]) name.style.setProperty('--k', CARD_FIX[p.logo]);
    }
    return el('a', {
      href: workPath(p.id), class: 'card reveal' + (p.span ? ' card--span' : '') + (p.scrim ? ' card--scrim' : ''), 'aria-label': p.name + ', ' + plural(vids.length),
      onclick: function (e) { openWork(e, p.id); }
    }, [
      media,
      el('div', { class: 'card-body' }, [
        el('div', null, [name, el('p', { class: 'card-meta', text: p.tag })]),
        el('span', { class: 'card-count', text: plural(vids.length) })
      ])
    ]);
  }
  /* Every card in every section opens a work page of its own (/work/<slug>/), the same way:
     a = animation, s = spec ad, f = short film, c = client (Barak, 11.12.2026) */
  function specCard(p) {
    var vids = allVideos(p);
    return el('a', {
      href: workPath(p.id), class: 'card reveal' + (p.scrim ? ' card--scrim' : ''), 'aria-label': p.name + ', ' + p.tag,
      onclick: function (e) { openWork(e, p.id); }
    }, [
      el('div', { class: 'card-media' }, [el('img', { src: poster(vids[0].id), alt: '', loading: 'lazy', style: p.coverPos ? 'object-position:' + p.coverPos : null })]),
      el('span', { class: 'play-badge', html: PLAY_SVG }),
      el('div', { class: 'card-body' }, [
        /* nameInImage: the cover already shows the title, so the name is for screen readers only */
        el('span', { class: 'card-name' + (p.nameInImage ? ' sr' : ''), text: p.name }),
        el('span', { class: 'card-meta', text: vids.length > 1 ? p.tag + ' · ' + plural(vids.length) : p.tag })
      ])
    ]);
  }
  /* Short films get the same shape as the other works, so they open the same page */
  var FILMS = S.films.map(function (f) {
    return { id: f.id, name: f.title, tag: f.tag, about: f.about, groups: [{ videos: [{ id: f.id, title: f.title }] }] };
  });
  function buildGrids() {
    S.clients.forEach(function (p) {
      (p.featured ? $('#clientGrid') : $('#clientGridSmall')).appendChild(clientCard(p, p.featured));
    });
    S.spec.forEach(function (p) {
      var card = specCard(p);
      if (p.wide) { card.classList.add('card--wide'); $('#specFeature').appendChild(card); }
      else $('#specGrid').appendChild(card);
    });
    (S.anims || []).forEach(function (p) { $('#animGrid').appendChild(specCard(p)); });
    FILMS.forEach(function (p) { $('#filmGrid').appendChild(specCard(p)); });
    S.process.forEach(function (s) {
      $('#processList').appendChild(el('li', { class: 'reveal' }, [el('h3', { text: s.title }), el('p', { text: s.text })]));
    });
  }

  /* ---------- Work page and player, both routed by the address ----------
     /work/<slug>/           a work page. The same address is also a real page (tools/seo-build.js),
                             which is what opens on reload, from a shared link or from Google
     /work/<slug>/#/v/<vid>  the player above that page
     #/v/<vid>               the player alone (hero wall)
     #/<kind>/<id>(/v/<vid>) old links, moved to the new address on arrival
     So the phone's back gesture always closes the top layer, and every work has a link to share. */
  var project = $('#project');
  var player = $('#player');
  var pv = $('#playerVideo');
  var lastFocus = null, playerFocus = null;
  var openedInSession = false, playerInSession = false, autoplay = false;
  var shownKey = '', shownVideo = '';
  var LISTS = { c: S.clients, a: S.anims || [], s: S.spec, f: FILMS };

  function findWork(kind, id) {
    var hit = (LISTS[kind] || []).filter(function (x) { return x.id === id; })[0];
    /* old links: #/s/<id> was also used for animations */
    if (!hit && kind === 's') hit = LISTS.a.filter(function (x) { return x.id === id; })[0];
    return hit;
  }
  function slugOf(id) { return (S.slugs && S.slugs[id]) || id; }
  function workPath(id) { return BASE + 'work/' + slugOf(id) + '/'; }
  function bySlug(slug) {
    var hit = null;
    Object.keys(LISTS).forEach(function (k) {
      LISTS[k].forEach(function (p) { if (slugOf(p.id) === slug) hit = { kind: k, p: p }; });
    });
    return hit;
  }
  /* A plain click opens the work over this page; ctrl, shift or middle click open the real page in a new tab */
  function openWork(e, id) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    go(id);
  }
  function go(id) {
    history.pushState(null, '', workPath(id));
    openedInSession = true; autoplay = true;
    route();
    autoplay = false;
  }
  function route() {
    var m = location.hash.match(/^#\/(c|a|s|f)\/([\w-]+)(?:\/v\/([\w-]+))?$/);
    var old = m && findWork(m[1], m[2]);
    if (old) history.replaceState(null, '', workPath(old.id) + (m[3] ? '#/v/' + m[3] : ''));
    var path = location.pathname;
    var hit = path.indexOf(BASE + 'work/') === 0 && bySlug(path.slice(BASE.length + 5).replace(/\/$/, ''));
    var mv = location.hash.match(/^#\/v\/([\w-]+)$/);
    if (hit) { if (project.hidden || shownKey !== hit.kind + '/' + hit.p.id) showProject(hit.p, hit.kind); }
    else hideProject();
    if (mv && TITLES[mv[1]]) showPlayer(mv[1]); else hidePlayer();
  }
  function photoEls(list) {
    return (list || []).map(function (ph) {
      return el('figure', { class: 'project-photo' }, [
        el('img', { src: R + 'media/photos/' + ph.src + '.webp?v=' + S.version, alt: ph.caption, loading: 'lazy' }),
        el('figcaption', { text: ph.caption })
      ]);
    });
  }
  function vcard(v, p) {
    var t = (TITLES[v.id] || {}).title || '';
    var land = meta[v.id] && meta[v.id].landscape;
    return el('button', { class: 'vcard' + (land ? ' vcard--wide' : ''), 'aria-label': (t || p.name) + ', ' + fmtDur(meta[v.id] && meta[v.id].duration), onclick: function () { openPlayer(v.id); } }, [
      el('div', { class: 'vcard-media' }, [
        el('img', { src: poster(v.id), alt: '', loading: 'lazy' }),
        el('span', { class: 'play-badge', html: PLAY_SVG })
      ]),
      el('span', { class: 'vcard-title' }, [
        el('bdi', { text: t }),
        el('span', { class: 'vcard-dur', text: fmtDur(meta[v.id] && meta[v.id].duration) })
      ])
    ]);
  }
  function stopSingle() {
    var sv = $('#projectGroups .single-video');
    if (sv) { sv.pause(); sv.removeAttribute('src'); sv.load(); }
  }
  function showProject(p, kind) {
    if (project.hidden) lastFocus = document.activeElement;
    stopSingle();
    shownKey = kind + '/' + p.id;
    var vids = allVideos(p);
    /* One video and nothing else (no events, no photos): the video itself is the page */
    var single = vids.length === 1 && !p.photos && !p.groups.some(function (g) { return g.title || g.photos; });
    var land = single && meta[vids[0].id] && meta[vids[0].id].landscape;
    project.classList.toggle('project--single', single);
    project.classList.toggle('project--portrait', single && !land);

    /* Header, the same order everywhere: name (or the client's logo), what it is, one sentence, a small note */
    var title = $('#projectTitle'); title.innerHTML = '';
    if (p.logo && STRIP[p.logo]) title.appendChild(stripImg(p.logo)); else title.textContent = p.name;
    $('#projectSub').textContent = kind === 'c' || p.tag === T.sec[kind] ? p.tag : T.sec[kind] + ' · ' + p.tag;
    $('#projectAbout').textContent = (p.about || '') + (p.adarena ? '\u00a0*' : '');
    $('#projectNote').textContent = p.adarena ? '* ' + S.adarenaNote + (p.award ? ' ' + p.award : '') : (kind === 's' ? T.specNote : '');

    var groups = $('#projectGroups'); groups.innerHTML = '';
    if (single) {
      var sv = el('video', { class: 'single-video', controls: '', playsinline: '', preload: 'metadata', poster: playerPoster(vids[0].id), 'aria-label': p.name });
      sv.src = R + 'media/videos/' + vids[0].id + '.mp4';
      groups.appendChild(sv);
      if (autoplay) sv.play().catch(function () {});
    } else {
      p.groups.forEach(function (g) {
        var grid = el('div', { class: 'video-grid' }, g.videos.map(function (v) { return vcard(v, p); }));
        /* A group can be an event of its own: title, short about, videos, then its photos */
        groups.appendChild(el('section', { class: 'group' }, [
          g.title ? el('h3', { class: 'group-title' + (g.about ? ' group-title--event' : ''), text: g.title }) : null,
          g.about ? el('p', { class: 'group-about', text: g.about }) : null,
          grid
        ].concat(photoEls(g.photos))));
      });
      /* p.photos (optional): stills such as the work seen live, shown under the videos */
      photoEls(p.photos).forEach(function (f) { groups.appendChild(f); });
    }
    /* More work: the next four of the same kind, like on the real work pages */
    var list = LISTS[kind], at = list.indexOf(p), more = $('#projectMore'); more.innerHTML = '';
    for (var i = 1; i < list.length && i <= 4; i++) {
      var m = list[(at + i) % list.length];
      var card = kind === 'c' ? clientCard(m, false) : specCard(m);
      card.classList.remove('reveal');
      more.appendChild(card);
    }
    heroVideos.forEach(function (v) { v.pause(); });
    project.hidden = false;
    project.scrollTop = 0;
    document.body.classList.add('locked');
    document.title = p.name + ' · AUDAX';
    $('[data-close-project]').focus();
  }
  function hideProject() {
    if (project.hidden) return;
    stopSingle();
    shownKey = '';
    project.hidden = true;
    document.body.classList.remove('locked');
    document.title = HOME_TITLE; /* the <title> from the HTML, so the search title lives in one place */
    resumeHero();
    if (lastFocus) lastFocus.focus();
  }
  function closeProject() {
    if (openedInSession) { openedInSession = false; history.back(); }
    else { history.replaceState(null, '', BASE); route(); }
  }
  $('[data-close-project]').addEventListener('click', closeProject);
  window.addEventListener('popstate', route);

  /* ---------- Player ---------- */
  function openPlayer(id) {
    history.pushState(null, '', location.pathname + '#/v/' + id);
    playerInSession = true;
    route();
  }
  function showPlayer(id) {
    if (!player.hidden && shownVideo === id) return;
    if (player.hidden) playerFocus = document.activeElement;
    shownVideo = id;
    pv.poster = playerPoster(id);
    pv.src = R + 'media/videos/' + id + '.mp4';
    var cap = $('#playerCaption'); cap.innerHTML = '';
    captionNodes(id).forEach(function (n) { cap.appendChild(n); });
    player.hidden = false;
    document.body.classList.add('locked');
    heroVideos.forEach(function (v) { v.pause(); });
    $('[data-close-player]').focus();
    pv.play().catch(function () {});
  }
  function hidePlayer() {
    if (player.hidden) return;
    pv.pause(); pv.removeAttribute('src'); pv.load();
    shownVideo = '';
    player.hidden = true;
    if (project.hidden) { document.body.classList.remove('locked'); resumeHero(); }
    if (playerFocus && document.contains(playerFocus) && playerFocus.offsetParent) playerFocus.focus();
  }
  function closePlayer() {
    if (playerInSession) { playerInSession = false; history.back(); }
    else {
      history.replaceState(null, '', location.pathname);
      route();
    }
  }
  function resumeHero() {
    if (heroPaused) return;
    heroVideos.forEach(function (v) {
      var r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) v.play().catch(function () {});
    });
  }
  $('[data-close-player]').addEventListener('click', closePlayer);
  player.addEventListener('click', function (e) { if (e.target === player) closePlayer(); });

  /* Keyboard: Esc closes the top layer; Tab stays inside open dialogs */
  document.addEventListener('keydown', function (e) {
    var layer = !player.hidden ? player : (!project.hidden ? project : null);
    if (!layer) return;
    if (e.key === 'Escape') { layer === player ? closePlayer() : closeProject(); return; }
    if (e.key === 'Tab') {
      var f = layer.querySelectorAll('button, a[href], video[controls]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Carousels: arrows move one card at a time ----------
     In RTL "next" scrolls toward the left (negative scrollLeft); in LTR toward the right. */
  function wireCarousels() {
    document.querySelectorAll('.carousel-nav').forEach(function (nav) {
      var track = document.getElementById(nav.getAttribute('data-carousel'));
      var dir = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
      var prev = nav.querySelector('[data-dir="prev"]'), next = nav.querySelector('[data-dir="next"]');
      function step() {
        var first = track.firstElementChild;
        return first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
      }
      function update() {
        var max = track.scrollWidth - track.clientWidth, pos = Math.abs(track.scrollLeft);
        prev.disabled = pos < 4;
        next.disabled = pos > max - 4;
        nav.hidden = max < 4;
      }
      prev.addEventListener('click', function () { track.scrollBy({ left: -dir * step() }); });
      next.addEventListener('click', function () { track.scrollBy({ left: dir * step() }); });
      track.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    });
  }

  /* ---------- Header, nav, reveal ---------- */
  function wireHeader() {
    var header = $('.site-header');
    var bar = $('#scrollProgress'), ticking = false;
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    var toggle = $('.menu-toggle'), nav = $('#nav');
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
      nav.classList.toggle('open', open); header.classList.toggle('menu-open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && toggle.getAttribute('aria-expanded') === 'true') toggle.click();
    });

    var links = {};
    nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) spy.observe(s); });
  }
  function wireReveal() {
    var items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ---------- Init ---------- */
  wireContacts();
  buildHero();
  buildLogos();
  buildGrids();
  wireHeader();
  wireCarousels();
  wireReveal();
  fetch(R + 'media/meta.json').then(function (r) { return r.json(); }).then(function (list) {
    list.forEach(function (m) { meta[m.id] = m; });
  }).catch(function () {}).then(route);
})();
