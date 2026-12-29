/* AIMAN: Portfolio application controller. Hash router, FLIP work field, Formats Lightbox. */
(function () {
  'use strict';
  var D = window.AIMAN_DATA, MEDIA = window.MEDIA, Plates = window.Plates;
  var view = document.getElementById('view');
  var hdr = document.getElementById('hdr');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  var EASE = 'cubic-bezier(.2,.7,.1,1)';
  var state = {
    filter: 'all',
    view: 'mosaic',
    sort: 'year',
    formatFilter: 'All',
    currency: 'USD',
    route: null,
    homeScroll: 0,
    flipFrom: null,
    letter: { need: 0, start: 1, budget: 1 },
    lightboxIdx: -1
  };

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function discLabel(ids) {
    return ids.map(function (id) {
      for (var i = 0; i < D.disciplines.length; i++) if (D.disciplines[i].id === id) return D.disciplines[i].label;
      return id;
    }).join(', ');
  }
  function discAbbr(ids) {
    return ids.map(function (id) {
      for (var i = 0; i < D.disciplines.length; i++) if (D.disciplines[i].id === id) return D.disciplines[i].abbr;
      return id.slice(0, 2).toUpperCase();
    }).join('/');
  }
  function byslug(s) {
    for (var i = 0; i < D.projects.length; i++) if (D.projects[i].slug === s) return D.projects[i];
    return null;
  }
  function anim(el, kf, opt) { if (RM || !el.animate) return null; try { return el.animate(kf, opt); } catch (e) { return null; } }
  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }
  function copy(text, msg) {
    function ok() { toast(msg || 'Copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, fallback); } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
      ok();
    }
  }
  function timeIn(tz) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' });
      var parts = f.formatToParts(new Date()), o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      return { hm: o.hour + ':' + o.minute, h: parseInt(o.hour, 10), wd: o.weekday };
    } catch (e) {
      var d = new Date();
      return { hm: ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2), h: d.getHours(), wd: 'Mon' };
    }
  }
  function isOpen(desk) {
    var t = timeIn(desk.tz);
    var wd = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(t.wd) >= 0;
    return wd && t.h >= desk.hours[0] && t.h < desk.hours[1];
  }
  function fv(form, n) { return form.elements.namedItem(n); }
  function sup(n) { return '<sup class="c">' + n + '</sup>'; }

  /* ---------- clocks ---------- */
  function tick() {
    $$('[data-clock]').forEach(function (el) { el.textContent = timeIn(el.getAttribute('data-clock')).hm; });
    $$('[data-open]').forEach(function (el) {
      var d = D.studio.desks[+el.getAttribute('data-open')];
      if (!d) return;
      var o = isOpen(d);
      el.textContent = o ? 'Online for active retainers' : 'Away, replies next business morning';
    });
  }
  var clockTimer = setInterval(tick, 1000);
  window.addEventListener('pagehide', function () { clearInterval(clockTimer); });

  /* ---------- scroll ---------- */
  var scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(function () {
      scrollQueued = false;
      var y = window.scrollY || window.pageYOffset;
      var isHome = !state.route || state.route.name === 'home';
      hdr.classList.toggle('is-compact', !isHome && y > 60);
      var ctrl = $('.ctrl');
      if (ctrl) {
        var hdrH = hdr ? hdr.getBoundingClientRect().height : 0;
        ctrl.classList.toggle('is-stuck', ctrl.getBoundingClientRect().top <= hdrH + 0.5 && y > 200);
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal(root) { $$('.rv', root).forEach(function (el) { if (io && !RM) io.observe(el); else el.classList.add('is-in'); }); }

  /* ---------- cursor ---------- */
  var cur = $('#cursor'), curLbl = $('#cursorLbl'), mx = -100, my = -100, cx = -100, cy = -100, curRAF = null, curLabel = '';
  if (FINE) {
    document.documentElement.classList.add('has-cursor');
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      var t = e.target.closest ? e.target : null;
      var overInput = !!(t && t.closest('input,textarea,select'));
      cur.classList.toggle('is-on', !overInput);
      var lab = t && t.closest('[data-cursor]');
      var label = lab ? lab.getAttribute('data-cursor') : '';
      if (label !== curLabel) {
        curLabel = label; curLbl.textContent = label;
        if (label) { cur.style.setProperty('--cw', (curLbl.scrollWidth + 2) + 'px'); }
        cur.classList.toggle('is-label', !!label);
      }
      cur.classList.toggle('is-link', !label && !overInput && !!(t && t.closest('a,button,[role="button"],input[type="range"],label.ed-upload-lbl')));
      if (!curRAF) curRAF = requestAnimationFrame(curLoop);
    }, { passive: true });
    document.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
  }
  function curLoop() {
    cx += (mx - cx) * 0.32; cy += (my - cy) * 0.32;
    cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    if (Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3) curRAF = requestAnimationFrame(curLoop); else curRAF = null;
  }

  /* ---------- menu ---------- */
  var menu = $('#menu'), menuBtn = $('#menuBtn');
  function closeMenu() {
    if (menu.hidden) return;
    menu.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = 'Menu';
    setTimeout(function () { menu.hidden = true; }, 220);
  }
  menuBtn.addEventListener('click', function () {
    if (menu.hidden) {
      menu.hidden = false;
      void menu.offsetWidth;
      menu.classList.add('is-open');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.textContent = 'Close';
    } else closeMenu();
  });
  $('.skip').addEventListener('click', function (e) { e.preventDefault(); view.focus(); });

  /* =========================================================
     LIGHTBOX (Formats & Reels Gallery)
     ========================================================= */
  var lb = $('#lightbox'), lbReturnFocus = null;
  function renderLightboxItem(idx) {
    var list = D.formats;
    if (!list.length) return;
    var safeIdx = ((idx % list.length) + list.length) % list.length;
    state.lightboxIdx = safeIdx;
    var f = list[safeIdx];
    $('#lbCode').textContent = f.code;
    $('#lbPlatform').textContent = f.platform;
    $('#lbRatio').textContent = f.ratio;
    $('#lbTitle').textContent = f.title;
    $('#lbDesc').textContent = f.detail;
    var frame = $('#lbFrame');
    frame.classList.toggle('is-reel', !!f.isReel);
    Plates.mount(frame, f.plate);
    $('#lbSpecs').innerHTML =
      '<div><dt>Primary KPI</dt><dd>' + esc(f.kpi) + '</dd></div>' +
      '<div><dt>Posting Cadence</dt><dd>' + esc(f.cadence) + '</dd></div>' +
      '<div><dt>Length / Scope</dt><dd>' + esc(f.duration) + '</dd></div>' +
      '<div><dt>Paid Ad Spend</dt><dd>$0 (100% Organic)</dd></div>';
    $('#lbBeats').innerHTML = f.beats.map(function (b, i) {
      return '<li><span>0' + (i + 1) + '</span><span>' + esc(b) + '</span></li>';
    }).join('');
    var link = $('#lbCaseLink');
    link.setAttribute('href', '#case/' + f.caseSlug);
    Plates.flush();
  }
  function openLightbox(idx, triggerEl) {
    lbReturnFocus = triggerEl || document.activeElement;
    lb.hidden = false;
    document.body.classList.add('is-modal');
    renderLightboxItem(idx);
    var closeBtn = $('[data-lb-close].lb-btn--close', lb);
    if (closeBtn) closeBtn.focus();
  }
  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('is-modal');
    state.lightboxIdx = -1;
    if (lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
  }
  $$('[data-lb-close]', lb).forEach(function (el) { el.addEventListener('click', closeLightbox); });
  $('#lbPrev').addEventListener('click', function () { renderLightboxItem(state.lightboxIdx - 1); });
  $('#lbNext').addEventListener('click', function () { renderLightboxItem(state.lightboxIdx + 1); });
  $('#lbCaseLink').addEventListener('click', function () { closeLightbox(); });
  window.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightboxItem(state.lightboxIdx - 1);
    else if (e.key === 'ArrowRight') renderLightboxItem(state.lightboxIdx + 1);
  });

  /* =========================================================
     HOME
     ========================================================= */
  var MOSAIC = [
    { gc: '1 / span 5', mt: '0px' }, { gc: '7 / span 3', mt: '120px' }, { gc: '10 / span 3', mt: '0px' },
    { gc: '2 / span 4', mt: '0px' }, { gc: '7 / span 5', mt: '54px' }, { gc: '1 / span 4', mt: '70px' }
  ];
  var MOSAIC_M = [
    { gc: '1 / span 4', mt: '0px' }, { gc: '1 / span 2', mt: '0px' }, { gc: '3 / span 2', mt: '56px' },
    { gc: '2 / span 3', mt: '0px' }, { gc: '1 / span 4', mt: '0px' }, { gc: '1 / span 4', mt: '0px' }
  ];

  function countFor(id) {
    if (id === 'all') return D.projects.length;
    return D.projects.filter(function (p) { return p.disc.indexOf(id) >= 0; }).length;
  }

  function renderHome() {
    var tiles = D.projects.map(function (p) {
      var key = p.plates[0], r = (MEDIA[key] && MEDIA[key].ratio) || 0.8;
      return '<a class="tile" href="#case/' + p.slug + '" data-slug="' + p.slug + '" data-disc="' + p.disc.join(' ') + '" data-cursor="View campaign" style="--r:' + r.toFixed(4) + '">' +
        '<div class="tile__media" data-key="' + key + '"></div>' +
        '<div class="tile__cap"><span class="tile__t">' + esc(p.title) + '</span><span class="tile__y t-meta">' + p.year + ' · ' + esc(p.sector) + ' · ' + discAbbr(p.disc) + '</span>' +
        '<span class="tile__d">' + esc(p.lede) + '</span>' +
        '<span class="tile__m">' + esc(p.kpiTag) + '</span></div></a>';
    }).join('');

    var filters = [{ id: 'all', label: 'All' }].concat(D.disciplines).map(function (d) {
      return '<button type="button" data-filter="' + d.id + '"' + (state.filter === d.id ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(d.label) + sup(countFor(d.id)) + '</button>';
    }).join('');
    var views = ['mosaic', 'grid', 'strip'].map(function (v) {
      return '<button type="button" data-view="' + v + '"' + (state.view === v ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + v.charAt(0).toUpperCase() + v.slice(1) + '</button>';
    }).join('');
    var dbox = [{ id: 'all', abbr: 'All', label: 'All organic disciplines' }].concat(D.disciplines).map(function (d) {
      return '<button type="button" data-filter="' + d.id + '" data-cursor="Filter"' + (state.filter === d.id ? ' class="is-on"' : '') + ' aria-label="Filter: ' + esc(d.label || d.abbr) + '">' + d.abbr + '<span class="dbox__k">' + countFor(d.id) + '</span></button>';
    }).join('');

    view.innerHTML =
      '<section class="hero">' +
        '<div class="grid12 hero__top t-meta">' +
          '<div class="hero__coords"><div class="lbl">Organic Social Desk</div><div class="muted">' + esc(D.studio.platforms) + '</div><div class="muted tnum">Fashion · Beauty · Lifestyle · ' + esc(D.studio.handle) + '</div></div>' +
          '<ul class="hero__now">' + D.currently.map(function (c) { return '<li><span class="muted">' + esc(c.k) + '</span><span>' + esc(c.v) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="hero__avail"><div class="lbl">Availability</div><div class="muted">' + esc(D.studio.availability) + '</div></div>' +
        '</div>' +
        '<div></div>' +
        '<div class="grid12 hero__base">' +
          '<div class="hero__id"><div class="dbox" role="group" aria-label="Filter campaigns by discipline">' + dbox + '</div>' +
          '<h1 class="t-xl hero__name">' + esc(D.studio.name || 'Aiman') + '</h1></div>' +
          '<div class="hero__line"><p class="t-d">' + esc(D.studio.line) + '</p><a class="arrlink ul" href="#contact">Start an organic inquiry <span aria-hidden="true">→</span></a></div>' +
        '</div>' +
      '</section>' +
      '<section class="hero-metrics grid12" aria-label="Organic portfolio highlights">' +
        D.heroMetrics.map(function (m) {
          return '<div class="hero-metrics__item"><span class="hero-metrics__n">' + esc(m.n) + '</span><span class="hero-metrics__k">' + esc(m.k) + '</span></div>';
        }).join('') +
      '</section>' +
      '<div class="ctrl grid12" id="ctrl">' +
        '<div class="ctrl__title">Selected campaigns' + sup(D.projects.length) + '</div>' +
        '<div class="ctrl__filters blist" role="group" aria-label="Discipline">' + filters + '</div>' +
        '<div class="ctrl__views blist" role="group" aria-label="Layout">' + views + '</div>' +
      '</div>' +
      '<div class="field" id="field" data-view="' + state.view + '">' + tiles + '</div>' +
      '<div class="strip-nav t-meta' + (state.view === 'strip' ? ' is-on' : '') + '" id="stripNav"><button type="button" data-strip="-1">← previous</button><div class="bar"><i id="stripBar"></i></div><button type="button" data-strip="1">next →</button></div>' +
      '<section class="sec grid12">' +
        '<div class="sec__lbl rv">Approach</div>' +
        '<div class="statement rv"><p class="t-d">' + esc(D.studio.approachStatement || '') + '</p>' +
        '<a class="arrlink ul" href="#formats">Explore Content Formats &amp; Reels <span aria-hidden="true">→</span></a></div>' +
      '</section>' +
      '<section class="sec">' +
        '<div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv">Organic Services</div></div>' +
        '<div class="caps rv">' + D.services.map(function (s, i) {
          return '<div class="caps__row"><div class="caps__k t-d">' + esc(s.label) + '</div><div class="caps__v">' + esc(s.items.join(' · ')) + '</div><div class="caps__n">0' + (i + 1) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="grid12"><p class="caps__note rv">Scope note: Every organic Instagram and Facebook service is covered. Paid media buying and ad management are not included.</p></div>' +
      '</section>' +
      '<section class="cta"><p class="t-d rv">' + esc(D.studio.homeCta || '') + '</p>' +
        '<a class="btn-signal rv" href="#contact">Inquire about a retainer →</a></section>';

    var field = $('#field');
    $$('.tile__media', field).forEach(function (m) { Plates.mount(m, m.getAttribute('data-key')); });
    applyFilterClasses(field);
    applyMosaic(field);
    bindField(field);

    $$('[data-filter]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-filter'); if (id === state.filter) return;
        var fromHero = !!b.closest('.dbox');
        state.filter = id; syncButtons();
        flip(field, function () { applyFilterClasses(field); applyMosaic(field); });
        if (fromHero) {
          var hdrH = hdr ? hdr.getBoundingClientRect().height : 0;
          var top = $('#ctrl').getBoundingClientRect().top + window.scrollY - hdrH;
          if (top > window.scrollY + 10) window.scrollTo({ top: top, behavior: RM ? 'auto' : 'smooth' });
        }
      });
    });
    $$('[data-view]', $('#ctrl')).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view'); if (v === state.view) return;
        state.view = v; syncButtons();
        flip(field, function () { field.setAttribute('data-view', v); field.scrollLeft = 0; applyMosaic(field); $('#stripNav').classList.toggle('is-on', v === 'strip'); });
        updateStripBar();
      });
    });
    $$('[data-strip]', view).forEach(function (b) {
      b.addEventListener('click', function () { field.scrollBy({ left: (+b.getAttribute('data-strip')) * field.clientWidth * 0.7, behavior: RM ? 'auto' : 'smooth' }); });
    });
    field.addEventListener('scroll', updateStripBar, { passive: true });
    updateStripBar();
  }

  function syncButtons() {
    $$('[data-filter]', view).forEach(function (b) { var on = b.getAttribute('data-filter') === state.filter; b.classList.toggle('is-on', on); if (!b.closest('.dbox')) b.setAttribute('aria-pressed', on); });
    $$('#ctrl [data-view]').forEach(function (b) { var on = b.getAttribute('data-view') === state.view; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  }
  function applyFilterClasses(field) {
    $$('.tile', field).forEach(function (t) { var on = state.filter === 'all' || t.getAttribute('data-disc').split(' ').indexOf(state.filter) >= 0; t.classList.toggle('is-out', !on); });
  }
  function applyMosaic(field) {
    var vis = $$('.tile:not(.is-out)', field);
    vis.forEach(function (t, i) {
      var a = MOSAIC[i % MOSAIC.length], b = MOSAIC_M[i % MOSAIC_M.length];
      t.style.setProperty('--gc', a.gc); t.style.setProperty('--mt', a.mt);
      t.style.setProperty('--gcm', b.gc); t.style.setProperty('--mtm', b.mt);
    });
  }
  function updateStripBar() {
    var f = $('#field'), bar = $('#stripBar'); if (!f || !bar) return;
    var max = f.scrollWidth - f.clientWidth, vis = f.clientWidth / Math.max(1, f.scrollWidth);
    bar.style.width = (vis * 100).toFixed(1) + '%';
    bar.style.transform = 'translateX(' + (max > 0 ? (f.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0).toFixed(1) + '%)';
  }

  /* ---- FLIP engine ---- */
  function snapshotCanvas(src, w, h) {
    var c = document.createElement('canvas'); var dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr));
    try {
      var iw = src && (src.naturalWidth || src.width), ih = src && (src.naturalHeight || src.height);
      if (iw && ih) {
        var scale = Math.max(c.width / iw, c.height / ih);
        var sw = c.width / scale, sh = c.height / scale;
        c.getContext('2d').drawImage(src, (iw - sw) * 0.5, (ih - sh) * 0.5, sw, sh, 0, 0, c.width, c.height);
      }
    } catch (e) {}
    return c;
  }
  function flip(field, mutate) {
    var tiles = $$('.tile', field), first = new Map();
    tiles.forEach(function (t) {
      if (t.classList.contains('is-out')) return;
      var m = t.querySelector('.tile__media'); var r = m.getBoundingClientRect();
      first.set(t, { m: r, c: t.querySelector('.tile__cap').getBoundingClientRect() });
    });
    field.classList.remove('is-hovering'); tiles.forEach(function (t) { t.classList.remove('is-hot'); });
    tiles.forEach(function (t) { t.getAnimations && t.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); }); });
    mutate();
    Plates.flush();
    var ghosts = $('#ghosts'), sx = window.scrollX, sy = window.scrollY, n = 0;
    tiles.forEach(function (t) {
      var f = first.get(t), out = t.classList.contains('is-out');
      var media = t.querySelector('.tile__media'), cap = t.querySelector('.tile__cap');
      if (out && f) {
        if (RM) return;
        if (f.m.bottom < -50 || f.m.top > window.innerHeight + 50) return;
        var g = document.createElement('div'); g.className = 'ghost';
        g.style.cssText = 'left:' + (f.m.left + sx) + 'px;top:' + (f.m.top + sy) + 'px;width:' + f.m.width + 'px;height:' + f.m.height + 'px';
        g.appendChild(snapshotCanvas(media.querySelector('img, canvas'), f.m.width, f.m.height));
        ghosts.appendChild(g); void g.offsetWidth;
        g.style.opacity = '0'; g.style.transform = 'scale(.92)';
        setTimeout(function () { g.remove(); }, 520);
        return;
      }
      if (out) return;
      var l = media.getBoundingClientRect();
      if (!f) {
        anim(t, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 120 + (n++) * 45, easing: EASE, fill: 'backwards' });
        return;
      }
      var dx = f.m.left - l.left, dy = f.m.top - l.top, kx = f.m.width / Math.max(1, l.width), ky = f.m.height / Math.max(1, l.height);
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(kx - 1) < 0.005 && Math.abs(ky - 1) < 0.005) return;
      var opts = { duration: 620, easing: EASE };
      anim(t, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], opts);
      anim(media, [{ transform: 'scale(' + kx + ',' + ky + ')' }, { transform: 'none' }], opts);
      anim(cap, [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], opts);
    });
  }

  var routeCleanups = [];
  function flushRouteCleanups() {
    while (routeCleanups.length) {
      try { routeCleanups.pop()(); } catch (_) {}
    }
  }

  function bindField(field) {
    var hot = null, dragging = false, moved = 0, startX = 0, startL = 0;
    field.addEventListener('mousemove', function (e) {
      if (dragging) return;
      var t = e.target.closest('.tile');
      if (t !== hot) { if (hot) hot.classList.remove('is-hot'); hot = t; if (t) t.classList.add('is-hot'); field.classList.toggle('is-hovering', !!t); }
      if (t) {
        var r = t.querySelector('.tile__media').getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width - 0.5) * -16, py = ((e.clientY - r.top) / r.height - 0.5) * -16;
        t.style.setProperty('--px', px.toFixed(1) + 'px'); t.style.setProperty('--py', py.toFixed(1) + 'px');
      }
    });
    field.addEventListener('mouseleave', function () { if (hot) hot.classList.remove('is-hot'); hot = null; field.classList.remove('is-hovering'); });
    field.addEventListener('mousedown', function (e) {
      if (state.view !== 'strip' || e.button !== 0) return;
      dragging = true; moved = 0; startX = e.clientX; startL = field.scrollLeft; field.classList.add('is-drag'); e.preventDefault();
    });
    var onWinMove = function (e) { if (!dragging) return; moved = Math.max(moved, Math.abs(e.clientX - startX)); field.scrollLeft = startL - (e.clientX - startX); };
    var onWinUp = function () { if (!dragging) return; dragging = false; field.classList.remove('is-drag'); };
    window.addEventListener('mousemove', onWinMove);
    window.addEventListener('mouseup', onWinUp);
    routeCleanups.push(function () { window.removeEventListener('mousemove', onWinMove); window.removeEventListener('mouseup', onWinUp); });
    field.addEventListener('wheel', function (e) {
      if (state.view !== 'strip' || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var max = field.scrollWidth - field.clientWidth;
      if ((e.deltaY > 0 && field.scrollLeft < max - 1) || (e.deltaY < 0 && field.scrollLeft > 1)) { field.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    field.addEventListener('click', function (e) {
      var t = e.target.closest('.tile'); if (!t) return;
      if (moved > 6) { e.preventDefault(); moved = 0; return; }
      var r = t.querySelector('.tile__media').getBoundingClientRect();
      state.flipFrom = { slug: t.getAttribute('data-slug'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } };
    });
  }

  /* =========================================================
     WORK: Campaign & Retainer Ledger
     ========================================================= */
  function allRows() {
    var rows = D.projects.map(function (p) { return { title: p.title, disc: p.disc, sector: p.sector, city: p.city, year: p.year, slug: p.slug, key: p.plates[0] }; });
    D.archive.forEach(function (a, i) { rows.push({ title: a.title, disc: a.disc, sector: a.sector, city: a.city, year: a.year, slug: null, key: 'archive-' + i, extra: { hue: a.hue, label: a.title, year: a.year } }); });
    return rows;
  }
  function sortRows(rows) {
    var s = state.sort;
    return rows.slice().sort(function (a, b) {
      if (s === 'name') return a.title.localeCompare(b.title);
      if (s === 'discipline') return discLabel(a.disc).localeCompare(discLabel(b.disc)) || b.year - a.year;
      return b.year - a.year || a.title.localeCompare(b.title);
    });
  }
  function renderWork() {
    var rows = allRows();
    var filters = [{ id: 'all', label: 'All' }].concat(D.disciplines).map(function (d) {
      var n = d.id === 'all' ? rows.length : rows.filter(function (r) { return r.disc.indexOf(d.id) >= 0; }).length;
      return '<button type="button" data-wfilter="' + d.id + '"' + (state.filter === d.id ? ' class="is-on"' : '') + '>' + esc(d.label) + sup(n) + '</button>';
    }).join('');
    var sorts = ['year', 'name', 'discipline'].map(function (s) {
      return '<button type="button" data-sort="' + s + '"' + (state.sort === s ? ' class="is-on"' : '') + '>' + s + '</button>';
    }).join('');
    view.innerHTML =
      '<section class="whead grid12"><div class="whead__t"><h1 class="t-d">Selected organic accounts' + sup(rows.length) + '</h1></div>' +
      '<p class="whead__d t-d">Fashion, beauty, and lifestyle brands managed organically across Instagram and Facebook. Six campaigns are documented in full; six more live in the retainer archive.</p></section>' +
      '<div class="wbar grid12"><div class="wbar__f blist" role="group" aria-label="Discipline">' + filters + '</div>' +
      '<div class="wbar__s blist" role="group" aria-label="Sort"><span class="muted">Sort</span>' + sorts + '</div></div>' +
      '<div class="ledger" id="ledger" role="list">' +
        '<div class="lrow lrow--head" role="presentation"><span class="l-name">Brand</span><span class="l-disc">Scope</span><span class="l-sec">Category</span><span class="l-city">Channel</span><span class="l-year">Year</span></div>' +
        sortRows(rows).map(rowHTML).join('') +
      '</div>';
    var ledger = $('#ledger');
    applyLedgerFilter();
    bindLedger(ledger);
    $$('[data-wfilter]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.filter = b.getAttribute('data-wfilter');
        $$('[data-wfilter]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        flipRows(ledger, applyLedgerFilter);
      });
    });
    $$('[data-sort]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.sort = b.getAttribute('data-sort');
        $$('[data-sort]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        flipRows(ledger, function () {
          var map = {}; $$('.lrow[data-key]', ledger).forEach(function (r) { map[r.getAttribute('data-key')] = r; });
          sortRows(allRows()).forEach(function (r) { ledger.appendChild(map[r.key]); });
        });
      });
    });
  }
  function rowHTML(r) {
    var inner = '<span class="l-name"><span>' + esc(r.title) + '</span>' + (r.slug ? '' : '<span class="l-tag">· Archive</span>') + '</span>' +
      '<span class="l-disc">' + esc(discLabel(r.disc)) + '</span><span class="l-sec">' + esc(r.sector) + '</span><span class="l-city">' + esc(r.city) + '</span><span class="l-year">' + r.year + '</span>';
    var attrs = ' data-key="' + r.key + '" data-disc="' + r.disc.join(' ') + '" role="listitem"' + (r.extra ? ' data-hue="' + r.extra.hue + '" data-label="' + esc(r.title) + '" data-year="' + r.year + '"' : '');
    return r.slug
      ? '<a class="lrow" href="#case/' + r.slug + '" data-slug="' + r.slug + '" data-cursor="View campaign"' + attrs + '>' + inner + '</a>'
      : '<div class="lrow" tabindex="0" data-cursor="Retainer archive"' + attrs + '>' + inner + '</div>';
  }
  function applyLedgerFilter() {
    $$('#ledger .lrow[data-key]').forEach(function (r) {
      var on = state.filter === 'all' || r.getAttribute('data-disc').split(' ').indexOf(state.filter) >= 0;
      r.classList.toggle('is-gone', !on);
    });
  }
  function flipRows(ledger, mutate) {
    var rows = $$('.lrow[data-key]', ledger), first = new Map();
    rows.forEach(function (r) { if (!r.classList.contains('is-gone')) first.set(r, r.getBoundingClientRect().top); });
    mutate();
    var n = 0;
    rows.forEach(function (r) {
      if (r.classList.contains('is-gone')) return;
      var top = r.getBoundingClientRect().top, f = first.get(r);
      if (f === undefined) { anim(r, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60 + (n++) * 25, easing: EASE, fill: 'backwards' }); return; }
      if (Math.abs(f - top) > 0.5) anim(r, [{ transform: 'translateY(' + (f - top) + 'px)' }, { transform: 'none' }], { duration: 560, easing: EASE });
    });
  }
  var pv = { el: null, x: 0, y: 0, tx: 0, ty: 0, raf: null, key: null };
  function bindLedger(ledger) {
    var prev = $('#preview'); pv.el = prev; prev.innerHTML = '<div class="pv"><canvas></canvas></div>';
    var box = prev.firstChild, canvas = box.firstChild, hot = null;
    function show(row) {
      var key = row.getAttribute('data-key'); if (pv.key === key) return; pv.key = key;
      var ratio = (MEDIA[key] && MEDIA[key].ratio) || 0.8, w = 300, h = Math.round(w / ratio);
      box.style.height = h + 'px';
      var extra = row.getAttribute('data-hue') ? { hue: row.getAttribute('data-hue'), label: row.getAttribute('data-label'), year: row.getAttribute('data-year') } : null;
      Plates.drawTo(canvas, key, w, h, extra);
      anim(box, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 340, easing: 'ease' });
    }
    ledger.addEventListener('mousemove', function (e) {
      var row = e.target.closest('.lrow[data-key]');
      if (row !== hot) { if (hot) hot.classList.remove('is-hot'); hot = row; if (row) { row.classList.add('is-hot'); show(row); } ledger.classList.toggle('is-hovering', !!row); prev.classList.toggle('is-on', !!row); }
      pv.tx = e.clientX + 24; pv.ty = e.clientY - 40;
      var ph = box.offsetHeight || 220; if (pv.ty + ph > window.innerHeight - 12) pv.ty = window.innerHeight - ph - 12;
      if (pv.tx + 312 > window.innerWidth) pv.tx = e.clientX - 324;
      if (!pv.raf) pv.raf = requestAnimationFrame(pvLoop);
    });
    ledger.addEventListener('mouseleave', function () { if (hot) hot.classList.remove('is-hot'); hot = null; pv.key = null; ledger.classList.remove('is-hovering'); prev.classList.remove('is-on'); });
    ledger.addEventListener('click', function (e) {
      var row = e.target.closest('a.lrow'); if (!row) return;
      if (prev.classList.contains('is-on')) { var r = box.getBoundingClientRect(); state.flipFrom = { slug: row.getAttribute('data-slug'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; }
    });
    ledger.addEventListener('keydown', function (e) { var row = e.target.closest('div.lrow'); if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toast(row.getAttribute('data-label') + ': private retainer archive, deck available on request.'); } });
    ledger.addEventListener('click', function (e) { var row = e.target.closest('div.lrow[data-key]'); if (row) toast(row.getAttribute('data-label') + ': private retainer archive, deck available on request.'); });
  }
  function pvLoop() {
    if (!pv.el) { pv.raf = null; return; }
    pv.x += (pv.tx - pv.x) * 0.2; pv.y += (pv.ty - pv.y) * 0.2;
    pv.el.style.transform = 'translate3d(' + pv.x.toFixed(1) + 'px,' + pv.y.toFixed(1) + 'px,0)';
    if (Math.abs(pv.tx - pv.x) > 0.3 || Math.abs(pv.ty - pv.y) > 0.3) pv.raf = requestAnimationFrame(pvLoop); else pv.raf = null;
  }

  /* =========================================================
     CONTENT FORMATS & REELS GALLERY (#formats)
     ========================================================= */
  function renderFormats() {
    var list = D.formats;
    var cats = ['All', 'Reels', 'Carousels', 'Stories', 'Facebook'];
    view.innerHTML =
      '<section class="fmt-head wrap grid12">' +
        '<div class="fmt-head__l"><div class="lbl">Organic Playbook</div><h1 class="t-xl" style="margin-top:14px">Formats &amp; Reels</h1></div>' +
        '<div class="fmt-head__r"><p class="t-d">Repeatable organic Instagram and Facebook formats for fashion, beauty, and lifestyle brands, built around watch time, saves, and real replies.</p>' +
        '<div class="fmt-filters blist" role="group" aria-label="Filter formats by platform">' +
        cats.map(function (c) {
          var cnt = c === 'All' ? list.length : list.filter(function (x) { return x.category === c; }).length;
          var on = state.formatFilter === c;
          return '<button type="button" class="' + (on ? 'is-on' : '') + '" data-fmt-f="' + c + '" aria-pressed="' + on + '">' + esc(c) + sup(cnt) + '</button>';
        }).join('') + '</div></div>' +
      '</section>' +
      '<section class="fmt-gallery grid12" id="fmtGallery">' +
        list.map(function (f, idx) {
          return '<article class="fmt-card rv" data-cat="' + esc(f.category) + '">' +
            '<div class="fmt-card__top"><span class="tnum">' + esc(f.code) + ' · ' + esc(f.ratio) + '</span><span>' + esc(f.platform) + '</span></div>' +
            '<button type="button" class="fmt-card__media" data-lb-open="' + idx + '" data-key="' + esc(f.plate) + '" data-cursor="Inspect" aria-label="Inspect ' + esc(f.title) + '"></button>' +
            '<div class="fmt-card__body">' +
              '<h2 class="fmt-card__title">' + esc(f.title) + '</h2>' +
              '<p class="fmt-card__desc">' + esc(f.summary) + '</p>' +
              '<div class="fmt-card__meta">' + esc(f.kpi) + ' · ' + esc(f.cadence) + '</div>' +
              '<div class="fmt-card__actions">' +
                '<button type="button" class="fmt-card__open ul" data-lb-open="' + idx + '">Inspect frame →</button>' +
                '<a class="fmt-card__spec-btn ul" href="#case/' + esc(f.caseSlug) + '">Campaign study</a>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</section>' +
      '<section class="fmt-ledger" id="fmtLedger">' +
        '<div class="grid12 fmt-ledger__head"><div class="sec__lbl">Format Blueprints</div><p class="muted fmt-ledger__sub">Click any format below to inspect the exact hook timing, posting cadence, and organic KPI focus.</p></div>' +
        list.map(function (f, i) {
          return '<article class="fmt-item rv' + (i === 0 ? ' is-open' : '') + '" data-cat="' + esc(f.category) + '">' +
            '<button type="button" class="fmt-row grid12" aria-expanded="' + (i === 0 ? 'true' : 'false') + '">' +
              '<span class="fmt-code tnum">' + esc(f.code) + '</span>' +
              '<span class="fmt-title t-d">' + esc(f.title) + '</span>' +
              '<span class="fmt-plat">' + esc(f.platform) + ' · ' + esc(f.ratio) + '</span>' +
              '<span class="fmt-kpi">' + esc(f.kpi) + '</span>' +
              '<span class="fmt-toggle">' + (i === 0 ? 'Hide spec −' : 'Read spec +') + '</span>' +
            '</button>' +
            '<div class="fmt-detail grid12">' +
              '<div class="fmt-beats-box"><div class="lbl">Hook &amp; Sequence Structure</div>' +
                '<ol class="fmt-beats">' + f.beats.map(function (b, bi) { return '<li><span>0' + (bi + 1) + '</span><span>' + esc(b) + '</span></li>'; }).join('') + '</ol>' +
              '</div>' +
              '<div class="fmt-copy"><div class="lbl">Why It Works Organically</div>' +
                '<p class="fmt-wall">' + esc(f.detail) + '</p>' +
                '<dl class="fmt-meta"><div><dt class="lbl">Cadence</dt><dd>' + esc(f.cadence) + '</dd></div><div><dt class="lbl">Format Spec</dt><dd class="tnum">' + esc(f.duration) + ' · ' + esc(f.ratio) + '</dd></div><div><dt class="lbl">Paid Boost</dt><dd>$0 (Organic only)</dd></div></dl>' +
                '<div class="fmt-copy__links">' +
                  '<button type="button" class="arrlink ul" data-lb-open="' + i + '">Open full preview <span aria-hidden="true">→</span></button>' +
                  '<a class="arrlink ul" href="#case/' + esc(f.caseSlug) + '">See live brand case study <span aria-hidden="true">→</span></a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</section>';

    $$('[data-key]', view).forEach(function (el) { Plates.mount(el, el.getAttribute('data-key')); });

    function applyFormatFilter(cat) {
      state.formatFilter = cat;
      $$('[data-fmt-f]', view).forEach(function (b) {
        var on = b.getAttribute('data-fmt-f') === cat;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on);
      });
      $$('.fmt-card, .fmt-item', view).forEach(function (el) {
        el.classList.toggle('is-hidden', cat !== 'All' && el.getAttribute('data-cat') !== cat);
      });
      Plates.flush();
    }
    applyFormatFilter(state.formatFilter);

    $$('[data-fmt-f]', view).forEach(function (btn) {
      btn.addEventListener('click', function () { applyFormatFilter(btn.getAttribute('data-fmt-f')); });
    });
    $$('[data-lb-open]', view).forEach(function (btn) {
      btn.addEventListener('click', function () { openLightbox(+btn.getAttribute('data-lb-open'), btn); });
    });
    $$('.fmt-row', view).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var art = btn.closest('.fmt-item');
        var open = !art.classList.contains('is-open');
        art.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        var tg = $('.fmt-toggle', btn);
        if (tg) tg.textContent = open ? 'Hide spec −' : 'Read spec +';
      });
    });
  }

  /* =========================================================
     CASE STUDY
     ========================================================= */
  function plateFig(key, cls, cap, figNo) {
    var m = MEDIA[key], r = m ? m.ratio : 1.333;
    var capHtml = '';
    if (cap !== false && m) {
      capHtml = figNo
        ? '<figcaption><span>' + esc(m.alt) + '</span><span class="ig-no">Fig. ' + figNo + '</span></figcaption>'
        : '<figcaption>' + esc(m.alt) + '</figcaption>';
    }
    return '<figure class="' + (cls || '') + '"><div class="plate" data-key="' + key + '" style="aspect-ratio:' + r.toFixed(4) + '"></div>' + capHtml + '</figure>';
  }
  function renderEdRuled(ed) {
    if (!ed) return '';
    return '<section class="ed-ruled rv">' +
      '<div class="ed-ruled__top grid12">' +
        '<div class="ed-ruled__scope"><div class="ed-ruled__k">Organic Scope</div><ul>' + ed.scope.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ed-ruled__feat"><div class="ed-ruled__k">Signature Formats</div><ul>' + ed.featured.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ed-ruled__yr"><div class="ed-ruled__k">Period</div><ul><li class="tnum">' + esc(ed.yearLabel) + '</li></ul></div>' +
      '</div>' +
      '<div class="ed-ruled__hr"></div>' +
      '<div class="ed-ruled__main grid12">' +
        '<div class="ed-ruled__lbl">' + esc(ed.label) + '</div>' +
        '<div class="ed-ruled__col">' +
          '<p class="ed-ruled__thesis">' + esc(ed.thesis) + '</p>' +
          '<div class="ed-ruled__sub">' + ed.cols.map(function (c) {
            return '<div class="ed-ruled__item"><h3>' + esc(c.title) + '</h3><p>' + esc(c.body) + '</p></div>';
          }).join('') + '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }
  function renderEdTrio(ed) {
    if (!ed) return '';
    return '<section class="ed-trio rv">' +
      '<div class="ed-trio__top grid12">' +
        '<h2 class="ed-trio__h">' + esc(ed.headline) + '</h2>' +
        '<div class="ed-trio__kick">' + ed.kicker.map(function (k) { return '<div>' + esc(k) + '</div>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="ed-trio__cols grid12">' +
        '<div class="ed-trio__c"><h3>Context</h3><p>' + esc(ed.context) + '</p></div>' +
        '<div class="ed-trio__c"><h3>Challenge</h3><p>' + esc(ed.challenge) + '</p></div>' +
        '<div class="ed-trio__c"><h3>Organic Deliverables</h3><ul class="ed-trio__list">' + ed.work.map(function (w) {
          return '<li><span class="ed-trio__x" aria-hidden="true">×</span><span>' + esc(w) + '</span></li>';
        }).join('') + '</ul></div>' +
      '</div>' +
    '</section>';
  }
  function renderEdTrifold(ed, keys) {
    if (!ed) return '';
    var platesHtml = keys && keys.length ? '<div class="ed-tri__plates">' + keys.map(function (k) {
      var m = MEDIA[k];
      return '<figure><div class="plate" data-key="' + k + '"></div>' + (m ? '<figcaption>' + esc(m.alt) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>' : '';
    return '<section class="ed-trifold rv"><div class="ed-tri__sheet">' +
      '<div class="ed-tri__top grid12">' +
        '<div class="ed-tri__essay"><h3>' + esc(ed.title) + '</h3>' + ed.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div>' +
        '<p class="ed-tri__pull">' + esc(ed.pull) + '</p>' +
      '</div>' +
      platesHtml +
      '<div class="ed-tri__notes">' + ed.notes.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div>' +
    '</div></section>';
  }
  function renderEdSpread(ed) {
    if (!ed) return '';
    return '<section class="ed-spread rv"><div class="ed-sp__grid">' +
      '<div class="ed-sp__left">' +
        '<div><div class="ed-sp__range">' + esc(ed.range) + '</div><h2 class="ed-sp__title">' + esc(ed.title) + '</h2></div>' +
        '<div class="ed-sp__foot"><span class="muted">' + esc(ed.folio) + '</span><div><div>' + esc(ed.codeTitle) + '</div><div class="ed-sp__code">' + esc(ed.code) + '</div></div></div>' +
      '</div>' +
      '<div class="ed-sp__right">' +
        '<div class="ed-sp__top">' +
          '<div><div class="ed-sp__k">Summary</div><p class="ed-sp__abs">' + esc(ed.abstract) + '</p></div>' +
          '<div><div class="ed-sp__k">Measured Notes</div><ul class="ed-sp__fn">' + ed.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<div class="ed-sp__epi">' + ed.epigraph.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' +
        '<div class="ed-sp__bot">' +
          '<div><div class="ed-sp__k">Focus Areas</div><div class="ed-sp__kw">' + ed.keywords.map(function (k) { return '<div>' + esc(k) + '</div>'; }).join('') + '</div></div>' +
          '<div class="ed-sp__essay">' + ed.essay.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="ed-sp__col">' + esc(ed.colophon) + '</div></div>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }
  function renderIgBento(keys) {
    if (!keys || keys.length < 3) return '';
    var m0 = MEDIA[keys[0]], m1 = MEDIA[keys[1]], m2 = MEDIA[keys[2]];
    return '<div class="ig-bento grid12 rv">' +
      '<figure class="ig-fig ig-bento__a"><div class="plate" data-key="' + keys[0] + '"></div><figcaption><span>' + esc(m0 ? m0.alt : '') + '</span><span class="ig-no">Fig. 01</span></figcaption></figure>' +
      '<div class="ig-bento__stack">' +
        '<figure class="ig-fig"><div class="plate" data-key="' + keys[1] + '"></div><figcaption><span>' + esc(m1 ? m1.alt : '') + '</span><span class="ig-no">Fig. 02</span></figcaption></figure>' +
        '<figure class="ig-fig"><div class="plate" data-key="' + keys[2] + '"></div><figcaption><span>' + esc(m2 ? m2.alt : '') + '</span><span class="ig-no">Fig. 03</span></figcaption></figure>' +
      '</div>' +
    '</div>';
  }
  function renderIgTriptych(keys) {
    if (!keys || keys.length < 3) return '';
    return '<div class="ig-triptych grid12 rv">' + keys.map(function (k, idx) {
      var m = MEDIA[k];
      return '<figure class="ig-fig"><div class="plate" data-key="' + k + '"></div><figcaption><span>' + esc(m ? m.alt : '') + '</span><span class="ig-no">Fig. 0' + (idx + 1) + '</span></figcaption></figure>';
    }).join('') + '</div>';
  }
  function renderIgOffset(keys) {
    if (!keys || keys.length < 2) return '';
    return '<div class="ig-offset grid12 rv">' +
      plateFig(keys[0], 'ig-fig ig-offset__a', true, '01') +
      plateFig(keys[1], 'ig-fig ig-offset__b', true, '02') +
    '</div>';
  }
  function renderCase(slug) {
    var p = byslug(slug);
    if (!p) {
      view.innerHTML = '<section class="chead grid12"><div class="chead__t"><h1 class="t-d">Campaign not found.</h1></div><div class="chead__l"><p class="t-d">That campaign is either in the private retainer archive or has moved.</p><a class="arrlink ul" href="#work" style="margin-top:20px">Back to all accounts <span aria-hidden="true">→</span></a></div></section><div style="height:40vh"></div>';
      return;
    }
    var i = D.projects.indexOf(p), next = D.projects[(i + 1) % D.projects.length], prevP = D.projects[(i - 1 + D.projects.length) % D.projects.length];
    var ed = p.editorial || {};
    var lay = p.layout || 'A';
    var meta = [
      ['Brand', p.client],
      ['Platforms', p.meta.platforms || p.city],
      ['Scope', discLabel(p.disc)],
      ['Role', p.meta.role],
      ['Retainer', p.meta.duration],
      ['Paid Ads', '$0 (100% Organic)']
    ];
    var sec = function (s, cols, padTop) {
      if (!s) return '';
      return '<div class="cbody"' + (padTop === false ? ' style="padding-top:0"' : '') + '><div class="cblock grid12 rv"><div class="sec__lbl lbl">' + esc(s.label) + '</div>' +
        (cols ? '<div class="cblock__cols">' : '<div class="cblock__p' + (s.body.length === 1 ? ' t-d' : '') + '">') + s.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div></div></div>';
    };
    var quoteHtml = p.quote ? '<div class="quote grid12 rv"><blockquote><p class="t-d">“' + esc(p.quote.text) + '”</p><cite>' + esc(p.quote.by) + '</cite></blockquote></div>' : '';
    var specHtml = p.specimen ? '<section class="spec rv" aria-label="Brand voice and caption specimen"><div class="spec__head"><span>' + esc(p.specimen.name) + '</span><span>click text below to test your own caption line</span></div>' +
      '<div class="spec__glyph" aria-hidden="true">' + esc(p.specimen.glyph) + '</div>' +
      '<div class="spec__set">' + esc(p.specimen.set) + '</div>' +
      '<p class="spec__sample t-d" id="specSample" contenteditable="true" spellcheck="false" aria-label="Editable sample caption">' + esc(p.specimen.sample) + '</p>' +
      '<label class="spec__range"><span>Preview size</span><input type="range" min="16" max="54" value="26" id="specSize" aria-label="Sample caption size"><span class="tnum" id="specVal">26 px</span></label></section>' : '';
    var swatchHtml = p.swatches ? '<section class="swatches rv"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl" style="grid-column:1/-1">Feed Palette · Click any swatch to copy hex</div></div><div class="grid12">' +
      p.swatches.map(function (s) { return '<div><button type="button" class="sw" data-hex="' + s.hex + '" data-cursor="Copy" style="background:' + s.hex + ';width:100%;display:block" aria-label="Copy ' + s.name + ' ' + s.hex + '"></button><div class="sw-cap"><span>' + esc(s.name) + '</span><span class="muted tnum">' + s.hex + '</span></div></div>'; }).join('') +
      '</div></section>' : '';
    var outsHtml = p.outcomes ? '<section class="outs rv"><div class="grid12">' + p.outcomes.map(function (o) { return '<div><div class="n">' + esc(o.n) + '</div><div class="k">' + esc(o.label) + '</div></div>'; }).join('') + '</div></section>' : '';

    var html =
      '<section class="chead grid12"><div class="chead__t"><h1 class="t-d">' + esc(p.title) + '</h1><span class="muted">' + p.year + ' · ' + esc(p.sector) + ' · ' + esc(p.city) + '</span></div>' +
      '<p class="chead__l t-d">' + esc(p.lede) + '</p></section>' +
      '<dl class="cmeta grid12">' + meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="chero"><div class="plate" id="caseHero" data-key="' + p.plates[0] + '"></div></div>';

    if (lay === 'A') {
      html +=
        sec(p.sections[0], false, true) +
        renderEdRuled(ed.ruled) +
        '<div class="pair grid12 rv" style="padding:0 var(--m)">' + plateFig(p.plates[1], 'pair__a') + plateFig(p.plates[2], 'pair__b') + '</div>' +
        sec(p.sections[1], true, false) +
        renderEdTrio(ed.trio) +
        quoteHtml +
        specHtml +
        renderEdTrifold(ed.trifold, [p.plates[3], p.plates[4], p.plates[5]]) +
        sec(p.sections[2], false, false) +
        renderEdSpread(ed.spread) +
        '<div class="wide rv">' + plateFig(p.plates[6], '', true) + '</div>';
    } else if (lay === 'B') {
      html +=
        '<div style="height:88px"></div>' +
        renderEdTrio(ed.trio) +
        renderIgBento([p.plates[1], p.plates[2], p.plates[3]]) +
        sec(p.sections[0], false, false) +
        renderEdSpread(ed.spread) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        specHtml +
        renderEdRuled(ed.ruled) +
        renderEdTrifold(ed.trifold, [p.plates[4], p.plates[5], p.plates[6]]) +
        sec(p.sections[2], false, false);
    } else if (lay === 'C') {
      html +=
        '<div style="height:88px"></div>' +
        renderEdSpread(ed.spread) +
        sec(p.sections[0], false, false) +
        renderIgOffset([p.plates[1], p.plates[2]]) +
        renderEdRuled(ed.ruled) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        renderIgTriptych([p.plates[3], p.plates[4], p.plates[5]]) +
        specHtml +
        renderEdTrio(ed.trio) +
        sec(p.sections[2], false, false) +
        '<div class="wide rv">' + plateFig(p.plates[6], '', true) + '</div>';
    } else {
      html +=
        sec(p.sections[0], false, true) +
        renderEdTrifold(ed.trifold, [p.plates[1], p.plates[2], p.plates[3]]) +
        renderEdTrio(ed.trio) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        renderIgBento([p.plates[4], p.plates[5], p.plates[6]]) +
        specHtml +
        renderEdSpread(ed.spread) +
        sec(p.sections[2], false, false) +
        renderEdRuled(ed.ruled);
    }

    html += swatchHtml + outsHtml +
      '<section class="credits grid12 rv"><div class="sec__lbl">Credits</div><ul>' + p.credits.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>' +
      '<a class="next" href="#case/' + next.slug + '" data-cursor="Next campaign" data-next="' + next.slug + '"><div class="next__in grid12"><div class="next__l">Next campaign</div><div class="next__t t-xl">' + esc(next.title) + '</div><div class="next__p" data-key="' + next.plates[0] + '"></div></div></a>' +
      '<div class="next__prev t-meta"><a href="#case/' + prevP.slug + '">← ' + esc(prevP.title) + '</a><a href="#work">All accounts →</a></div>';
    view.innerHTML = html;
    $$('[data-key]', view).forEach(function (el) { Plates.mount(el, el.getAttribute('data-key')); });
    var size = $('#specSize');
    if (size) size.addEventListener('input', function () { $('#specSample').style.fontSize = size.value + 'px'; $('#specVal').textContent = size.value + ' px'; });
    $$('.sw', view).forEach(function (b) { b.addEventListener('click', function () { copy(b.getAttribute('data-hex'), b.getAttribute('data-hex') + ' copied'); }); });
    var nx = $('.next', view);
    nx.addEventListener('click', function () { var r = $('.next__p', nx).getBoundingClientRect(); state.flipFrom = { slug: nx.getAttribute('data-next'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; });
  }

  /* =========================================================
     ABOUT
     ========================================================= */
  function renderAbout() {
    view.innerHTML =
      '<section class="ahead grid12"><div class="ahead__s"><p class="t-d">' + esc(D.studio.aboutBio || '') + '</p>' +
        '<p class="muted" style="margin-top:22px">' + esc(D.studio.aboutCredit || '') + '</p></div>' +
        '<div class="ahead__p" data-key="studio-desk"></div><div class="ahead__cap">' + esc(D.studio.deskCaption || '') + '</div></section>' +
      '<section class="pillars"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv" style="grid-column:1/-1">Principles</div></div><div class="grid12">' +
        D.pillars.map(function (p) { return '<article class="rv"><div class="pn">' + esc(p.n) + '</div><h3 class="t-d">' + esc(p.title) + '</h3><p>' + esc(p.body) + '</p></article>'; }).join('') + '</div></section>' +
      '<section class="mono-sec grid12"><div class="sec__lbl rv">Monogram</div><div class="mono-txt rv"><p>Every organic profile is built nine grid tiles at a time so the feed feels calm and easy to recognize.</p><p class="muted">Move across the AM grid to illuminate the studio mark.</p></div>' +
        '<div class="mono-cv rv" id="monoCv" data-cursor="Grid"><canvas aria-label="Interactive monogram AM for Aiman"></canvas></div></section>' +
      '<section class="aledger"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv" style="grid-column:1/-1">Milestones</div></div><div class="ledger rv" id="aled">' +
        '<div class="lrow lrow--head"><span class="a-y">Year</span><span class="a-e">Milestone</span><span class="a-p">Focus</span></div>' +
        D.ledger.map(function (l) { return '<div class="lrow"><span class="a-y">' + esc(l.year) + '</span><span class="a-e">' + esc(l.event) + '</span><span class="a-p">' + esc(l.place) + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="clients grid12"><div class="sec__lbl rv">Selected Brands</div><p class="t-d rv">' + esc(D.clients.join(', ')) + '.</p></section>';
    Plates.mount($('.ahead__p', view), 'studio-desk');
    var led = $('#aled');
    led.addEventListener('mouseover', function (e) {
      var row = e.target.closest('.lrow:not(.lrow--head)');
      $$('.lrow', led).forEach(function (x) { x.classList.toggle('is-hot', x === row); });
      led.classList.toggle('is-hovering', !!row);
    });
    led.addEventListener('mouseleave', function () { led.classList.remove('is-hovering'); $$('.lrow', led).forEach(function (x) { x.classList.remove('is-hot'); }); });
    monogram($('#monoCv'));
  }

  function monogram(host) {
    var cv = host.querySelector('canvas'), ctx = cv.getContext('2d'), cells = [], cols = 0, rows = 0, cw = 0, W = 0, H = 0, raf = null, px = -999, py = -999;
    function build() {
      W = host.clientWidth; H = host.clientHeight; if (!W || !H) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = W < 500 ? 36 : 56; cw = W / cols; rows = Math.floor(H / cw);
      var off = document.createElement('canvas'); off.width = cols; off.height = rows; var o = off.getContext('2d');
      o.fillStyle = '#000'; o.textBaseline = 'alphabetic'; o.font = '500 ' + Math.round(rows * 0.92) + 'px "Inter Tight","Helvetica Neue",Arial,sans-serif'; o.textAlign = 'center';
      o.fillText('AM', cols / 2, rows * 0.83);
      var data = o.getImageData(0, 0, cols, rows).data; cells = [];
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) { var a = data[(y * cols + x) * 4 + 3]; cells.push({ x: x, y: y, on: a > 90, heat: 0 }); }
      draw();
    }
    function rr(x, y, s, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + s, y, x + s, y + s, r); ctx.arcTo(x + s, y + s, x, y + s, r); ctx.arcTo(x, y + s, x, y, r); ctx.arcTo(x, y, x + s, y, r); ctx.closePath(); }
    function draw() {
      ctx.clearRect(0, 0, W, H); var active = false, oy = (H - rows * cw) / 2, gap = Math.max(1, cw * 0.12), s = cw - gap;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i], ccx = c.x * cw + cw / 2, ccy = oy + c.y * cw + cw / 2, d = Math.hypot(ccx - px, ccy - py), target = d < cw * 5 ? 1 - d / (cw * 5) : 0;
        if (target > c.heat) c.heat = target; else c.heat *= 0.94;
        if (c.heat > 0.01) active = true; else c.heat = 0;
        var fill;
        if (c.on) fill = c.heat > 0.05 ? '#FFFFFF' : '#171111';
        else fill = c.heat > 0.05 ? 'rgba(23,17,17,' + (0.08 + c.heat * 0.14).toFixed(3) + ')' : 'rgba(23,17,17,0.06)';
        ctx.fillStyle = fill; rr(c.x * cw + gap / 2, oy + c.y * cw + gap / 2, s, Math.min(3, s / 3)); ctx.fill();
      }
      raf = active ? requestAnimationFrame(draw) : null;
    }
    host.addEventListener('pointermove', function (e) { var r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; if (!raf) raf = requestAnimationFrame(draw); });
    host.addEventListener('pointerleave', function () { px = py = -999; if (!raf) raf = requestAnimationFrame(draw); });
    build();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (host.isConnected) build(); });
    var t;
    var onResize = function () { clearTimeout(t); t = setTimeout(function () { if (host.isConnected) build(); }, 150); };
    window.addEventListener('resize', onResize);
    routeCleanups.push(function () { clearTimeout(t); if (raf) { cancelAnimationFrame(raf); raf = null; } window.removeEventListener('resize', onResize); });
  }

  /* =========================================================
     CONTACT: Interactive Organic Retainer Letter
     ========================================================= */
  function renderContact() {
    var L = D.letter, st = state.letter, desks = D.studio.desks, brand = D.studio.name || 'Aiman';
    var needsList = (L.needs && L.needs.length) ? L.needs : ['full organic Instagram & Facebook management'];
    var startsList = (L.starts && L.starts.length) ? L.starts : ['next month'];
    var curBudgets = (L.budgets && L.budgets[state.currency] && L.budgets[state.currency].length) ? L.budgets[state.currency] : ['$2.5k to $4k / mo'];
    st.need = st.need % needsList.length;
    st.start = st.start % startsList.length;
    st.budget = st.budget % curBudgets.length;
    function chip(name, val, list) {
      return '<button type="button" class="chip" data-chip="' + name + '" data-cursor="Change" aria-label="Change ' + name + ', currently ' + esc(list[val]) + '"><span class="chip__v">' + esc(list[val]) + '</span><span class="chip__i" aria-hidden="true">↻</span></button>';
    }
    view.innerHTML =
      '<section class="khead grid12"><h1 class="khead__t t-d">Tell me about your brand. Let’s plan your organic Instagram &amp; Facebook growth.</h1>' +
        '<p class="khead__s muted">' + esc(D.studio.availability) + '</p></section>' +
      '<section class="letter grid12" id="letter"><div class="sec__lbl">Retainer Brief</div><div class="letter__body">' +
        '<form class="letter__text" id="letterForm" novalidate><input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">Hello ' + esc(brand) + ', my name is <span class="fld" data-f="name"><input name="name" placeholder="your name" autocomplete="name" aria-label="Your name"></span> from <span class="fld" data-f="org"><input name="org" placeholder="brand / @handle" autocomplete="organization" aria-label="Brand or social handle"></span>. ' +
          'We are looking for ' + chip('need', st.need, needsList) + ' and would like to begin ' + chip('start', st.start, startsList) + '. ' +
          'Our monthly organic budget is around ' + chip('budget', st.budget, curBudgets) + ' <span class="cur blist" role="group" aria-label="Currency">' + ['USD', 'EUR', 'GBP'].map(function (c) { return '<button type="button" data-cur="' + c + '"' + (c === state.currency ? ' class="is-on"' : '') + '>' + c + '</button>'; }).join('') + '</span>. ' +
          'You can reach me at <span class="fld is-email" data-f="email"><input name="email" type="email" placeholder="email address" autocomplete="email" aria-label="Email address"></span>.' +
          '<div class="letter__actions"><button type="submit" class="btn-signal">Send brief to ' + esc(brand) + ' →</button><button type="button" class="arrlink ul" id="copyLetter">Copy as plain text <span aria-hidden="true">↗</span></button><a class="arrlink ul" href="' + esc(D.studio.linkedin || 'https://www.linkedin.com/in/aimansocial') + '" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><span class="muted t-meta">or email ' + esc(D.studio.email) + '</span></div>' +
        '</form>' +
        '<div class="letter__done" id="letterDone"></div>' +
      '</div></section>' +
      '<section class="desks"><div class="grid12">' + desks.map(function (d, i) {
        return '<div><div class="desk__h"><span class="lbl">' + esc(d.city) + '</span><span class="muted t-meta">' + esc(d.coords) + '</span></div><div class="desk__t" data-clock="' + esc(d.tz) + '">--:--</div>' +
          '<div>' + esc(d.address) + '</div><div class="desk__s t-meta" data-open="' + i + '"></div></div>';
      }).join('') + '</div></section>' +
      '<section class="faq grid12"><div class="sec__lbl">Before you write</div><div class="faq__list">' + D.faq.map(function (f, i) {
        return '<div class="faq__i"><button type="button" class="faq__q t-d" aria-expanded="false" aria-controls="fa' + i + '"><span>' + esc(f.q) + '</span><span class="pm" aria-hidden="true">+</span></button><div class="faq__a" id="fa' + i + '"><div><p>' + esc(f.a) + '</p></div></div></div>';
      }).join('') + '</div></section>';

    var form = $('#letterForm');
    $$('.fld input', form).forEach(function (inp) {
      function size() { var n = Math.max((inp.value || inp.placeholder).length, 4); inp.style.width = (n + 1) + 'ch'; }
      inp.addEventListener('input', function () { size(); inp.parentNode.classList.remove('is-bad'); });
      size();
    });
    $$('[data-chip]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-chip');
        var list = k === 'need' ? needsList : k === 'start' ? startsList : ((L.budgets && L.budgets[state.currency] && L.budgets[state.currency].length) ? L.budgets[state.currency] : curBudgets);
        st[k] = (st[k] + 1) % list.length; rollChip(b, list[st[k]], k);
      });
    });
    $$('[data-cur]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        state.currency = b.getAttribute('data-cur');
        $$('[data-cur]', form).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        var nextBudgets = (L.budgets && L.budgets[state.currency] && L.budgets[state.currency].length) ? L.budgets[state.currency] : curBudgets;
        st.budget = st.budget % nextBudgets.length;
        rollChip($('[data-chip="budget"]', form), nextBudgets[st.budget], 'budget');
      });
    });
    $('#copyLetter').addEventListener('click', function () { copy(letterText(form), 'Brief copied. Paste it into any email or DM'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      var name = fv(form, 'name').value.trim(), email = fv(form, 'email').value.trim();
      if (!name) bad.push('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.push('email');
      $$('.fld', form).forEach(function (f) { f.classList.toggle('is-bad', bad.indexOf(f.getAttribute('data-f')) >= 0); });
      if (bad.length) {
        var first = fv(form, bad[0]);
        first.focus();
        anim(first.parentNode, [{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 300, easing: 'ease' });
        return;
      }
      fileLetter(form);
    });
    $$('.faq__q', view).forEach(function (q) {
      q.addEventListener('click', function () {
        var it = q.parentNode, open = !it.classList.contains('is-open');
        it.classList.toggle('is-open', open);
        q.setAttribute('aria-expanded', open);
      });
    });
    tick();
  }
  function rollChip(b, val, k) {
    var v = b.querySelector('.chip__v'); b.setAttribute('aria-label', 'Change ' + k + ', currently ' + val);
    if (RM) { v.textContent = val; return; }
    v.classList.add('is-out');
    setTimeout(function () { v.textContent = val; v.classList.remove('is-out'); v.classList.add('is-in'); void v.offsetWidth; v.classList.remove('is-in'); }, 150);
  }
  function letterText(form) {
    var L = D.letter, st = state.letter, brand = D.studio.name || 'Aiman';
    var needVal = (L.needs && L.needs[st.need]) || 'organic social media management';
    var startVal = (L.starts && L.starts[st.start]) || 'next month';
    var budVal = (L.budgets && L.budgets[state.currency] && L.budgets[state.currency][st.budget]) || '$2.5k to $4k / mo';
    return 'Hello ' + brand + ',\n\nMy name is ' + (fv(form, 'name').value.trim() || '[name]') + ' from ' + (fv(form, 'org').value.trim() || '[brand / handle]') + '. We are looking for ' + needVal + ' and would like to begin ' + startVal + '. Our monthly organic budget is around ' + budVal + '. You can reach me at ' + (fv(form, 'email').value.trim() || '[email]') + '.\n';
  }
  function fileLetter(form) {
    var sec = $('#letter'), done = $('#letterDone'), txt = letterText(form), brand = D.studio.name || 'Aiman';
    var no = 104 + (Array.prototype.reduce.call(fv(form, 'name').value, function (a, ch) { return a + ch.charCodeAt(0); }, 0) % 880);
    var d = new Date(), date = d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear();
    done.innerHTML = '<div class="filed pre"><div class="filed__no"><span>Brief No. 0' + no + '</span><span>' + date + '</span></div>' +
      '<p class="t-d">Thank you, ' + esc(fv(form, 'name').value.trim().split(' ')[0]) + '. Your organic brief is queued for ' + esc(brand) + '. Expect a personal reply with initial Instagram &amp; Facebook notes within 48 hours.</p>' +
      '<p class="filed__q">' + esc(txt).replace(/\n/g, '<br>') + '</p>' +
      '<div class="filed__a"><button type="button" class="arrlink ul" id="again">Write another brief <span>→</span></button><button type="button" class="arrlink ul" id="copyFiled">Copy brief text <span>↗</span></button></div></div>';
    sec.classList.add('is-filed');
    var card = $('.filed', done); void card.offsetWidth; card.classList.remove('pre');
    $('#copyFiled').addEventListener('click', function () { copy(txt, 'Brief copied to clipboard'); });
    $('#again').addEventListener('click', function () {
      sec.classList.remove('is-filed');
      form.reset();
      $$('.fld input', form).forEach(function (i) { i.dispatchEvent(new Event('input')); });
      fv(form, 'name').focus();
    });
    var top = sec.getBoundingClientRect().top + window.scrollY - 90;
    if (top < window.scrollY) window.scrollTo({ top: top, behavior: RM ? 'auto' : 'smooth' });
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  function parse() {
    var h = (location.hash || '#home').replace(/^#\/?/, '');
    var parts = h.split('/');
    var name = parts[0] || 'home';
    if (name === 'exhibitions') name = 'formats';
    if (['home', 'work', 'case', 'formats', 'about', 'contact', 'edit'].indexOf(name) < 0) name = 'home';
    var slug = null;
    if (parts[1]) {
      try { slug = decodeURIComponent(parts[1]); } catch (_) { slug = parts[1]; }
    }
    return { name: name, slug: slug };
  }
  var routing = false, pendingRoute = false;
  function route() {
    if (routing) { pendingRoute = true; return; }
    closeLightbox();
    var r = parse(), prev = state.route;
    if (prev && prev.name === 'home') state.homeScroll = window.scrollY;
    closeMenu();
    var shared = r.name === 'case' && state.flipFrom && state.flipFrom.slug === r.slug && !RM ? state.flipFrom : null;
    state.flipFrom = null;
    var first = !prev;
    routing = true;
    if (pv.el) { pv.el.classList.remove('is-on'); pv.key = null; }
    curLabel = ''; cur.classList.remove('is-label', 'is-link');
    function swap() {
      flushRouteCleanups();
      state.route = r;
      document.body.classList.toggle('is-home', r.name === 'home');
      document.body.classList.toggle('is-edit', r.name === 'edit');
      if (window.AIMAN_STORE && window.AIMAN_STORE.syncChrome) window.AIMAN_STORE.syncChrome();
      if (r.name === 'home') renderHome();
      else if (r.name === 'work') renderWork();
      else if (r.name === 'case') renderCase(r.slug);
      else if (r.name === 'formats') renderFormats();
      else if (r.name === 'about') renderAbout();
      else if (r.name === 'edit') {
        if (window.AIMAN_EDITOR && window.AIMAN_EDITOR.render) {
          window.AIMAN_EDITOR.render(view, { toast: toast });
        } else {
          view.innerHTML = '<section class="wrap" style="padding-top:120px"><p class="t-d">Owner Studio failed to load.</p></section>';
        }
      }
      else renderContact();
      $$('.nav a, .hdr__cta, .ftr__edit').forEach(function (a) {
        var n = a.getAttribute('data-nav');
        a.classList.toggle('is-on', n === r.name || (r.name === 'case' && n === 'work'));
      });
      document.title = titleFor(r);
      var y = (r.name === 'home' && prev && prev.name === 'case') ? state.homeScroll : 0;
      window.scrollTo(0, y);
      onScroll();
      reveal(view);
      tick();
      Plates.flush();
      if (shared) {
        var hero = $('#caseHero');
        view.classList.remove('is-leaving', 'pre-enter');
        if (hero) {
          var l = hero.getBoundingClientRect(), f = shared.rect;
          var kx = f.width / l.width, ky = f.height / l.height;
          anim(hero, [{ transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px) scale(' + kx + ',' + ky + ')' }, { transform: 'none' }], { duration: 740, easing: EASE });
          $$('.chead, .cmeta', view).forEach(function (el, i) { anim(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 200 + i * 80, easing: EASE, fill: 'backwards' }); });
        }
      } else if (!first && !RM) {
        view.classList.remove('is-leaving'); view.classList.add('pre-enter'); void view.offsetWidth; view.classList.remove('pre-enter');
      } else { view.classList.remove('is-leaving'); }
      routing = false;
      if (pendingRoute) { pendingRoute = false; if (parse().name !== r.name || parse().slug !== r.slug) route(); }
    }
    if (first || shared || RM) swap();
    else { view.classList.add('is-leaving'); setTimeout(swap, 150); }
  }
  function titleFor(r) {
    var brand = (D.studio && D.studio.name) || 'Aiman';
    if (r.name === 'case') { var p = byslug(r.slug); return (p ? p.title + ' | ' : '') + brand; }
    return {
      home: brand + ' | Organic Social Media Management (Instagram & Facebook)',
      work: 'All Organic Accounts | ' + brand,
      formats: 'Content Formats & Reels Gallery | ' + brand,
      about: 'About | ' + brand,
      contact: 'Inquire | ' + brand,
      edit: 'Owner Studio | ' + brand
    }[r.name];
  }

  /* =========================================================
     INTRO PIXEL LOADER
     ========================================================= */
  function runLoader(onDone) {
    var el = $('#loader');
    if (!el) { onDone(); return; }
    var seenLoader = false; try { seenLoader = sessionStorage.getItem('aiman_seen_loader') === '1'; } catch (e) {}
    if (parse().name === 'edit' || seenLoader) {
      if (el.parentNode) el.parentNode.removeChild(el);
      onDone();
      return;
    }
    var track = $('#loaderTrack'), pctEl = $('#loaderPct'), msgEl = $('#loaderMsg'), sprEl = $('#loaderSprite');
    var COLS = 20, cells = [];
    for (var i = 0; i < COLS; i++) {
      var px = document.createElement('span');
      px.className = 'loader__px';
      track.appendChild(px);
      cells.push(px);
    }
    var sprDots = [];
    for (var s = 0; s < 25; s++) {
      var dot = document.createElement('i');
      sprEl.appendChild(dot);
      sprDots.push(dot);
    }
    var FRAMES = [
      [1,0,1,0,1, 0,0,0,0,0, 1,0,1,0,1, 0,0,0,0,0, 1,0,1,0,1],
      [0,1,1,1,0, 0,1,0,1,0, 0,1,1,1,0, 0,1,0,1,0, 0,1,1,1,0],
      [0,1,1,1,0, 1,0,0,0,1, 1,1,1,1,1, 1,0,0,0,1, 1,0,0,0,1],
      [0,0,1,0,0, 0,1,1,1,0, 1,1,1,1,1, 0,1,1,1,0, 0,0,1,0,0],
      [0,0,0,0,0, 0,0,0,0,1, 0,0,0,1,0, 1,0,1,0,0, 0,1,0,0,0]
    ];
    var brand = (D.studio && D.studio.name) || 'Aiman';
    var LINES = [
      'Sequencing the 3×3 grid...',
      'Trimming the 9:16 Reels hook...',
      'Curating Instagram & Facebook calendars...',
      'Opening ' + brand + '’s portfolio...',
      'Ready.'
    ];
    function drawSprite(idx) {
      var f = FRAMES[idx % FRAMES.length];
      for (var k = 0; k < 25; k++) sprDots[k].classList.toggle('is-on', !!f[k]);
    }
    var lastLine = -1;
    function setLine(idx) {
      if (idx === lastLine) return;
      lastLine = idx;
      drawSprite(idx);
      msgEl.classList.add('is-swap');
      setTimeout(function () { msgEl.textContent = LINES[idx]; msgEl.classList.remove('is-swap'); }, 100);
    }

    document.body.classList.add('is-loading');
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      for (var j = 0; j < COLS; j++) { cells[j].classList.add('is-on'); cells[j].classList.remove('is-tip'); }
      pctEl.textContent = '100%';
      setLine(4);
      setTimeout(function () {
        document.body.classList.remove('is-loading');
        el.classList.add('is-done');
        onDone();
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 560);
      }, RM ? 80 : 200);
    }

    el.addEventListener('click', finish);
    window.addEventListener('keydown', function onKey(e) {
      if (finished) { window.removeEventListener('keydown', onKey); return; }
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.removeEventListener('keydown', onKey);
        finish();
      }
    });

    if (RM) { drawSprite(4); finish(); return; }
    drawSprite(0);
    var step = 0;
    try { sessionStorage.setItem('aiman_seen_loader', '1'); } catch (e) {}
    var delays = [32, 28, 30, 38, 26, 28, 32, 40, 26, 28, 32, 38, 26, 28, 32, 38, 26, 28, 30, 34];
    function advance() {
      if (finished) return;
      step++;
      var pct = Math.min(100, Math.round((step / COLS) * 100));
      pctEl.textContent = (pct < 10 ? '0' : '') + pct + '%';
      for (var j = 0; j < COLS; j++) {
        cells[j].classList.toggle('is-on', j < step - 1 || step >= COLS);
        cells[j].classList.toggle('is-tip', j === step - 1 && step < COLS);
      }
      if (pct < 26) setLine(0);
      else if (pct < 52) setLine(1);
      else if (pct < 78) setLine(2);
      else if (pct < 100) setLine(3);
      if (step < COLS) setTimeout(advance, delays[step] || 75);
      else finish();
    }
    setTimeout(advance, 120);
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(updateStripBar, 120); });
  route();
  tick();
  runLoader(function () {
    Plates.flush();
    reveal(view);
  });
  window.AIMAN = { state: state, route: route };
})();
