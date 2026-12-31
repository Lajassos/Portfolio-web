/* AIMAN — Restored Swiss editorial interactions, pixel loader, kinetic field & custom cursor */
(function () {
  'use strict';
  var D = window.PORTFOLIO_DATA;
  if (!D) return;

  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COARSE = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function workById(id) {
    return D.work.find(function (w) { return w.id === id; });
  }

  /* =========================================================
     1. INTRO PIXEL LOADER (exact original feel)
     ========================================================= */
  function runLoader(onDone) {
    var el = $('#loader');
    if (!el) { document.documentElement.classList.remove('is-loading'); document.body.classList.remove('is-loading'); onDone(); return; }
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
    var MSGS = [
      'Sequencing the grid...',
      'Loading selected designs...',
      'Aligning typography...',
      'Preparing editorial view...',
      'Ready.'
    ];
    function drawSprite(idx) {
      var f = FRAMES[idx % FRAMES.length];
      for (var k = 0; k < 25; k++) sprDots[k].classList.toggle('is-on', !!f[k]);
    }
    var lastMsg = -1, msgTimer = null;
    function setMsg(idx, immediate) {
      if (idx === lastMsg || !msgEl) return;
      lastMsg = idx;
      clearTimeout(msgTimer);
      if (immediate) {
        msgEl.textContent = MSGS[idx] || MSGS[MSGS.length - 1];
        msgEl.classList.remove('is-swap');
        return;
      }
      msgEl.classList.add('is-swap');
      msgTimer = setTimeout(function () {
        msgEl.textContent = MSGS[idx] || MSGS[MSGS.length - 1];
        msgEl.classList.remove('is-swap');
      }, 70);
    }

    var finished = false, timer = null;
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      for (var c = 0; c < COLS; c++) { cells[c].classList.add('is-on'); cells[c].classList.remove('is-tip'); }
      if (pctEl) pctEl.textContent = '100%';
      drawSprite(4);
      setMsg(4, true);
      setTimeout(function () {
        el.classList.add('is-done');
        document.documentElement.classList.remove('is-loading');
        document.body.classList.remove('is-loading');
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 560);
        onDone();
      }, RM ? 50 : 220);
    }

    el.addEventListener('click', finish);
    window.addEventListener('keydown', function onKey(e) {
      if (finished) { window.removeEventListener('keydown', onKey); return; }
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.removeEventListener('keydown', onKey);
        finish();
      }
    });

    if (RM) { finish(); return; }
    drawSprite(0);
    var step = 0;
    timer = setInterval(function () {
      step++;
      var pct = Math.min(100, Math.round((step / COLS) * 100));
      if (pctEl) pctEl.textContent = (pct < 10 ? '0' : '') + pct + '%';
      for (var c = 0; c < COLS; c++) {
        cells[c].classList.toggle('is-on', c < step);
        cells[c].classList.toggle('is-tip', c === step - 1 && step < COLS);
      }
      var phase = Math.min(3, Math.floor((step / COLS) * 4));
      drawSprite(phase);
      setMsg(phase);
      if (step >= COLS) finish();
    }, 52);
  }

  /* =========================================================
     2. MOSAIC STAGGER POSITIONS (exact original Swiss rhythm)
     ========================================================= */
  var HERO_SLOTS = [
    { gc: '1 / 4', mt: '0px', gcm: '1 / 3', mtm: '0px' },
    { gc: '4 / 7', mt: '36px', gcm: '3 / 5', mtm: '22px' },
    { gc: '7 / 10', mt: '12px', gcm: '1 / 3', mtm: '0px' },
    { gc: '10 / 13', mt: '48px', gcm: '3 / 5', mtm: '22px' }
  ];

  var GALLERY_SLOTS = [
    { gc: '1 / 5', mt: '0px', gcm: '1 / 5', mtm: '0px' },
    { gc: '6 / 9', mt: '56px', gcm: '1 / 3', mtm: '0px' },
    { gc: '10 / 13', mt: '14px', gcm: '3 / 5', mtm: '24px' },
    { gc: '2 / 6', mt: '20px', gcm: '1 / 5', mtm: '0px' },
    { gc: '7 / 11', mt: '72px', gcm: '1 / 3', mtm: '0px' },
    { gc: '1 / 4', mt: '10px', gcm: '3 / 5', mtm: '20px' },
    { gc: '5 / 9', mt: '48px', gcm: '1 / 5', mtm: '0px' },
    { gc: '10 / 13', mt: '0px', gcm: '1 / 3', mtm: '0px' },
    { gc: '2 / 6', mt: '32px', gcm: '3 / 5', mtm: '20px' },
    { gc: '7 / 11', mt: '0px', gcm: '1 / 5', mtm: '0px' }
  ];

  function tileHTML(w, slot, isEager) {
    var ratio = (w.width / w.height).toFixed(4);
    var style = '--r:' + ratio + ';';
    if (slot) {
      style += '--gc:' + slot.gc + ';--mt:' + slot.mt + ';--gcm:' + slot.gcm + ';--mtm:' + slot.mtm + ';';
    }
    var aiTag = w.aiGenerated ? '<span class="tile__ai">AI-generated image</span>' : '';
    var imgAttrs = isEager ? 'decoding="async" fetchpriority="high"' : 'loading="lazy" decoding="async"';
    return (
      '<button type="button" class="tile" style="' + style + '" data-open-work="' + esc(w.id) + '" data-cursor="View ↗" aria-label="Enlarge ' + esc(w.title) + '">' +
        '<div class="tile__media">' +
          '<img src="' + esc(w.file) + '" alt="' + esc(w.alt) + '" width="' + w.width + '" height="' + w.height + '" ' + imgAttrs + '>' +
        '</div>' +
        '<div class="tile__cap">' +
          '<span class="tile__t">' + esc(w.title) + '</span>' +
          '<span class="tile__y">' + esc(w.formatLabel) + '</span>' +
          aiTag +
          '<span class="tile__d">' + esc(w.note) + '</span>' +
        '</div>' +
      '</button>'
    );
  }

  /* Render 1: Hero Collage (4 unique featured pieces) */
  function heroWork() {
    return D.work.filter(function (w) { return w.placement ? w.placement === 'hero' : !!w.hero; });
  }
  function galleryWork() {
    return D.work.filter(function (w) { return w.placement ? w.placement === 'gallery' : !w.hero; });
  }

  function renderHeroCollage() {
    var root = $('#heroCollage');
    if (!root) return;
    var items = heroWork().slice(0, 4);
    root.innerHTML = items.map(function (w, i) { return tileHTML(w, HERO_SLOTS[i], true); }).join('');
    bindFieldHover(root);
  }

  /* Render 2: Selected Designs + Filters + View Switcher (unique non-repeating items) */
  var activeFilter = 'all';
  var activeView = 'mosaic';

  function renderFilters() {
    var root = $('#galleryFilters');
    if (!root) return;
    var pool = galleryWork();
    var visible = D.filters.filter(function (f) {
      if (f.id === 'all') return pool.length > 0;
      return pool.some(function (w) { return w.category === f.id; });
    });
    root.innerHTML = visible.map(function (f) {
      var count = f.id === 'all' ? pool.length : pool.filter(function (w) { return w.category === f.id; }).length;
      return (
        '<button type="button" class="' + (activeFilter === f.id ? 'is-on' : '') + '" data-filter="' + esc(f.id) + '" aria-pressed="' + (activeFilter === f.id ? 'true' : 'false') + '">' +
          esc(f.label) + ' <sup class="tnum">' + count + '</sup>' +
        '</button>'
      );
    }).join('');
  }

  var gallerySwitchTimer = null;
  function renderGallery(animate) {
    var root = $('#galleryGrid');
    var stripNav = $('#stripNav');
    if (!root) return;
    root.setAttribute('data-view', activeView);
    if (stripNav) stripNav.classList.toggle('is-on', activeView === 'strip');

    var pool = galleryWork();
    var items = activeFilter === 'all'
      ? pool
      : pool.filter(function (w) { return w.category === activeFilter; });

    root.innerHTML = items.map(function (w, i) {
      return tileHTML(w, GALLERY_SLOTS[i % GALLERY_SLOTS.length], false);
    }).join('');
    if (animate && !RM) {
      root.classList.remove('is-switching');
      void root.offsetWidth;
      root.classList.add('is-switching');
      clearTimeout(gallerySwitchTimer);
      gallerySwitchTimer = setTimeout(function () { root.classList.remove('is-switching'); }, 260);
    }
    bindFieldHover(root);
    updateStripBar();
    requestAnimationFrame(updateStripBar);
    resetCursorState();
  }

  /* Hover dimming + subtle cursor parallax on tiles (exact original) */
  function bindFieldHover(field) {
    if (!field || COARSE) return;
    field.onmouseleave = function () {
      field.classList.remove('is-hovering');
      $$('.tile.is-hot', field).forEach(function (t) {
        t.classList.remove('is-hot');
        t.style.setProperty('--px', '0px');
        t.style.setProperty('--py', '0px');
      });
    };
    $$('.tile', field).forEach(function (tile) {
      tile.addEventListener('mouseenter', function () {
        field.classList.add('is-hovering');
        $$('.tile.is-hot', field).forEach(function (t) { t.classList.remove('is-hot'); });
        tile.classList.add('is-hot');
      });
      tile.addEventListener('mousemove', function (e) {
        if (RM) return;
        var r = tile.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * -8;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * -8;
        tile.style.setProperty('--px', dx.toFixed(1) + 'px');
        tile.style.setProperty('--py', dy.toFixed(1) + 'px');
      });
      tile.addEventListener('mouseleave', function () {
        tile.classList.remove('is-hot');
        tile.style.setProperty('--px', '0px');
        tile.style.setProperty('--py', '0px');
      });
    });
  }

  /* Strip drag & progress bar */
  var galleryEl = $('#galleryGrid');
  function updateStripBar() {
    var bar = $('#stripBar');
    var stripNav = $('#stripNav');
    if (!galleryEl || !bar) return;
    if (activeView !== 'strip') {
      if (stripNav) stripNav.classList.remove('is-on');
      return;
    }
    var max = galleryEl.scrollWidth - galleryEl.clientWidth;
    if (stripNav) stripNav.classList.toggle('is-on', max > 4);
    var pct = max > 0 ? (galleryEl.scrollLeft / max) * 400 : 0;
    bar.style.transform = 'translateX(' + pct.toFixed(1) + '%)';
  }
  var stripDrag = { on: false, x: 0, sl: 0, moved: false };
  if (galleryEl) {
    galleryEl.addEventListener('scroll', updateStripBar, { passive: true });
    galleryEl.addEventListener('mousedown', function (e) {
      if (activeView !== 'strip') return;
      stripDrag.on = true; stripDrag.x = e.clientX; stripDrag.sl = galleryEl.scrollLeft; stripDrag.moved = false;
      galleryEl.classList.add('is-drag');
    });
    window.addEventListener('mousemove', function (e) {
      if (!stripDrag.on) return;
      var dx = e.clientX - stripDrag.x;
      if (Math.abs(dx) > 5) stripDrag.moved = true;
      galleryEl.scrollLeft = stripDrag.sl - dx;
    });
    window.addEventListener('mouseup', function () {
      if (!stripDrag.on) return;
      stripDrag.on = false;
      galleryEl.classList.remove('is-drag');
      if (stripDrag.moved) {
        setTimeout(function () { stripDrag.moved = false; }, 0);
      }
    });
  }
  var stripPrev = $('#stripPrev'), stripNext = $('#stripNext');
  if (stripPrev) stripPrev.addEventListener('click', function () { if (galleryEl) galleryEl.scrollBy({ left: -360, behavior: 'smooth' }); });
  if (stripNext) stripNext.addEventListener('click', function () { if (galleryEl) galleryEl.scrollBy({ left: 360, behavior: 'smooth' }); });

  /* Render 3: Concept Projects */
  function renderProjects() {
    var root = $('#projectsList');
    if (!root) return;
    root.innerHTML = D.conceptProjects.map(function (p) {
      var designs = p.workIds.map(workById).filter(Boolean);
      var galClass = 'proj__gallery' + (designs.length <= 2 ? ' proj__gallery--two' : '');
      return (
        '<article class="proj" id="project-' + esc(p.id) + '">' +
          '<div class="grid12 proj__head">' +
            '<div class="proj__tag lbl">' + esc(p.badge) + '</div>' +
            '<div class="proj__title-wrap">' +
              '<h3 class="t-d">' + esc(p.title) + '</h3>' +
              '<p class="proj__sub">' + esc(p.subtitle) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="caps">' +
            '<div class="caps__row"><span class="caps__k">Hypothetical brief</span><span class="caps__v">' + esc(p.brief) + '</span><span class="caps__n">01</span></div>' +
            '<div class="caps__row"><span class="caps__k">Target audience</span><span class="caps__v">' + esc(p.audience) + '</span><span class="caps__n">02</span></div>' +
            '<div class="caps__row"><span class="caps__k">Goal</span><span class="caps__v">' + esc(p.goal) + '</span><span class="caps__n">03</span></div>' +
            '<div class="caps__row"><span class="caps__k">3 content pillars</span><div class="caps__v"><ul class="proj__list">' + p.pillars.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><span class="caps__n">04</span></div>' +
          '</div>' +
          '<div class="' + galClass + '">' +
            designs.map(function (w) { return tileHTML(w, null, false); }).join('') +
          '</div>' +
          '<div class="caps proj__captions">' +
            p.captions.map(function (c, idx) {
              return '<div class="caps__row"><span class="caps__k">' + esc(c.label) + '</span><span class="caps__v">' + esc(c.text) + '</span><span class="caps__n">C0' + (idx + 1) + '</span></div>';
            }).join('') +
            '<div class="caps__row"><span class="caps__k">What I would measure</span><div class="caps__v"><ul class="proj__list">' + p.metrics.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div><span class="caps__n">KPI</span></div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    $$('.proj__gallery', root).forEach(bindFieldHover);
  }

  /* Render 4: 7-Day Content Calendar */
  function renderCalendar() {
    var root = $('#calendarGrid');
    if (!root) return;
    var head =
      '<div class="lrow lrow--head">' +
        '<span class="cal-day">Day</span>' +
        '<span class="cal-fmt">Format</span>' +
        '<span class="cal-topic">Topic</span>' +
        '<span class="cal-hook">Hook</span>' +
        '<span class="cal-cta">CTA</span>' +
      '</div>';
    var rows = D.calendar.map(function (c) {
      return (
        '<div class="lrow">' +
          '<span class="cal-day">' + esc(c.day) + '</span>' +
          '<span class="cal-fmt">' + esc(c.format) + '</span>' +
          '<span class="cal-topic"><span class="cal-mob-lbl">Topic</span>' + esc(c.topic) + '</span>' +
          '<span class="cal-hook"><span class="cal-mob-lbl">Hook</span>' + esc(c.hook) + '</span>' +
          '<span class="cal-cta"><span class="cal-mob-lbl">CTA</span>' + esc(c.cta) + '</span>' +
        '</div>'
      );
    }).join('');
    root.innerHTML = head + rows;
    if (!COARSE) {
      root.addEventListener('mouseleave', function () {
        root.classList.remove('is-hovering');
        $$('.lrow.is-hot', root).forEach(function (r) { r.classList.remove('is-hot'); });
      });
      $$('.lrow:not(.lrow--head)', root).forEach(function (row) {
        row.addEventListener('mouseenter', function () {
          root.classList.add('is-hovering');
          $$('.lrow.is-hot', root).forEach(function (r) { r.classList.remove('is-hot'); });
          row.classList.add('is-hot');
        });
      });
    }
  }

  /* Render 5: Hooks & Captions Lab */
  function renderLab() {
    var root = $('#labGrid');
    if (!root) return;
    root.innerHTML = D.captionLab.map(function (item) {
      return (
        '<article class="lab-row">' +
          '<div class="lab-row__tag">' + esc(item.tag) + '</div>' +
          '<div class="lab-row__weak"><span class="lab-k">Before (weak)</span>' + esc(item.weak) + '</div>' +
          '<div class="lab-row__better"><span class="lab-k">After (clearer)</span>' + esc(item.better) + '</div>' +
          '<div class="lab-row__why"><span class="lab-k">Why</span>' + esc(item.why) + '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* Render 6: How I Work */
  function renderProcess() {
    var root = $('#processGrid');
    if (!root) return;
    root.innerHTML = D.process.map(function (s) {
      return (
        '<article>' +
          '<span class="pn">' + esc(s.step) + '</span>' +
          '<h3>' + esc(s.name) + '</h3>' +
          '<p>' + esc(s.desc) + '</p>' +
          '<p class="pdeliv">' + esc(s.deliverable) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  /* Render 7: Starter Packages */
  function renderPackages() {
    var root = $('#packagesGrid');
    if (!root) return;
    root.innerHTML = D.packages.map(function (pkg) {
      return (
        '<article class="pkg">' +
          '<span class="lbl">' + esc(pkg.tag) + '</span>' +
          '<h3 class="t-d">' + esc(pkg.title) + '</h3>' +
          '<p class="muted">' + esc(pkg.summary) + '</p>' +
          '<ul class="pkg__list">' + pkg.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
          '<a href="#contact" class="btn-signal pkg__cta" data-quote-msg="' + esc(pkg.ctaMessage) + '">Ask for a quote <span aria-hidden="true">→</span></a>' +
        '</article>'
      );
    }).join('');
  }

  /* Render 8: Tools */
  function renderTools() {
    var root = $('#toolsGrid');
    if (!root) return;
    root.innerHTML = D.tools.map(function (t, i) {
      return (
        '<div class="caps__row">' +
          '<span class="caps__k">' + esc(t.name) + '<br><span class="t-meta muted" style="font-weight:400;">' + esc(t.role) + '</span></span>' +
          '<span class="caps__v">' + esc(t.review) + '</span>' +
          '<span class="caps__n">0' + (i + 1) + '</span>' +
        '</div>'
      );
    }).join('');
  }

  /* Render 9: About */
  function renderAbout() {
    var h = $('#aboutHeading'), copy = $('#aboutCopy');
    if (h) h.textContent = D.about.heading;
    if (copy) copy.innerHTML = D.about.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  }

  /* Render 10: FAQ (exact original rotating + accordion) */
  function renderFaq() {
    var root = $('#faqList');
    if (!root) return;
    root.innerHTML = D.faqs.map(function (f, i) {
      return (
        '<div class="faq__i" data-faq="' + i + '">' +
          '<button type="button" class="faq__q" aria-expanded="false">' +
            '<span>' + esc(f.q) + '</span>' +
            '<span class="pm" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="faq__a"><div><p>' + esc(f.a) + '</p></div></div>' +
        '</div>'
      );
    }).join('');
  }

  /* =========================================================
     LIGHTBOX (exact original Swiss modal + future slides ready)
     ========================================================= */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbFmt = $('#lbFmt'),
      lbDims = $('#lbDims'), lbNote = $('#lbNote'), lbAi = $('#lbAi'),
      lbNav = $('#lbSlidesNav'), lbCount = $('#lbSlideCount'), lbPrev = $('#lbPrev'), lbNext = $('#lbNext');
  var currentItem = null, currentSlide = 0, lbCloseTimer = null;

  function updateLightboxSlide() {
    if (!currentItem || !lbImg) return;
    var slides = (currentItem.slides && currentItem.slides.length) ? currentItem.slides : [currentItem.file];
    lbImg.src = slides[currentSlide] || currentItem.file;
    lbImg.alt = currentItem.alt;
    if (lbNav && lbCount) {
      if (slides.length > 1) {
        lbNav.classList.add('is-active');
        lbCount.textContent = (currentSlide + 1) + ' / ' + slides.length;
      } else {
        lbNav.classList.remove('is-active');
      }
    }
  }

  function openLightbox(id) {
    var item = workById(id);
    if (!item || !lb) return;
    currentItem = item;
    currentSlide = 0;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbFmt) lbFmt.textContent = item.formatLabel;
    if (lbDims) lbDims.textContent = item.width + ' × ' + item.height + 'px';
    if (lbNote) lbNote.textContent = item.note;
    if (lbAi) lbAi.style.display = item.aiGenerated ? 'inline-block' : 'none';
    clearTimeout(lbCloseTimer);
    updateLightboxSlide();
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.documentElement.classList.add('is-modal');
    document.body.classList.add('is-modal');
    resetCursorState();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.classList.remove('is-open');
    document.documentElement.classList.remove('is-modal');
    document.body.classList.remove('is-modal');
    resetCursorState();
    clearTimeout(lbCloseTimer);
    lbCloseTimer = setTimeout(function () {
      lb.hidden = true;
      if (lbImg) lbImg.removeAttribute('src');
      currentItem = null;
    }, RM ? 10 : 220);
  }

  if (lbPrev) lbPrev.addEventListener('click', function () {
    if (!currentItem || !currentItem.slides || currentItem.slides.length <= 1) return;
    currentSlide = (currentSlide - 1 + currentItem.slides.length) % currentItem.slides.length;
    updateLightboxSlide();
  });
  if (lbNext) lbNext.addEventListener('click', function () {
    if (!currentItem || !currentItem.slides || currentItem.slides.length <= 1) return;
    currentSlide = (currentSlide + 1) % currentItem.slides.length;
    updateLightboxSlide();
  });

  /* =========================================================
     CUSTOM CURSOR + SCROLL REVEAL + HEADER COMPACT
     ========================================================= */
  var cursorEl = null;
  function resetCursorState() {
    if (cursorEl) cursorEl.classList.remove('is-label', 'is-link');
  }

  function initCursor() {
    if (COARSE || RM) return;
    var cur = $('#cursor'), lbl = $('#cursorLbl');
    if (!cur) return;
    cursorEl = cur;
    document.documentElement.classList.add('has-cursor');
    var tx = -100, ty = -100, cx = -100, cy = -100, rafId = null;
    function stepCursor() {
      cx += (tx - cx) * 0.32;
      cy += (ty - cy) * 0.32;
      if (Math.abs(tx - cx) < 0.15 && Math.abs(ty - cy) < 0.15) {
        cx = tx; cy = ty;
        cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
        rafId = null;
        return;
      }
      cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      rafId = requestAnimationFrame(stepCursor);
    }
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!cur.classList.contains('is-on')) {
        cx = tx; cy = ty;
        cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
        cur.classList.add('is-on');
      }
      var hit = e.target && e.target.closest ? e.target.closest('[data-cursor]') : null;
      var link = e.target && e.target.closest ? e.target.closest('a, button') : null;
      if (hit) {
        var text = hit.getAttribute('data-cursor');
        lbl.textContent = text;
        cur.style.setProperty('--cw', Math.max(88, text.length * 9 + 28) + 'px');
        cur.classList.add('is-label');
        cur.classList.remove('is-link');
      } else if (link) {
        cur.classList.remove('is-label');
        cur.classList.add('is-link');
      } else {
        cur.classList.remove('is-label', 'is-link');
      }
      if (!rafId) rafId = requestAnimationFrame(stepCursor);
    }, { passive: true });
    document.addEventListener('mouseleave', function () {
      cur.classList.remove('is-on', 'is-label', 'is-link');
    });
  }

  /* =========================================================
     SINGLE-VIEW PAGE SWITCHER (tap menu/nav to view one section at a time)
     ========================================================= */
  var PAGES = ['top', 'work', 'projects', 'calendar', 'lab', 'process', 'packages', 'tools', 'about', 'faq', 'contact'];
  var pageViews = $$('.page-view[data-page]');
  var allNavLinks = $$('[data-nav]');
  var activePage = 'top';
  var pageEnterTimer = null;

  function revealActivePage() {
    var activeEl = $('.page-view[data-page="' + activePage + '"]');
    if (!activeEl) return;
    if (activeEl.classList.contains('rv')) activeEl.classList.add('is-in');
    $$('.rv', activeEl).forEach(function (n) { n.classList.add('is-in'); });
  }

  function updateNavActive() {
    allNavLinks.forEach(function (a) {
      var isLogo = a.classList.contains('logo');
      if (isLogo) return;
      var on = a.getAttribute('data-nav') === activePage;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function setPage(pageId, opts) {
    opts = opts || {};
    var next = PAGES.indexOf(pageId) !== -1 ? pageId : 'top';
    activePage = next;

    pageViews.forEach(function (el) {
      var isTarget = el.getAttribute('data-page') === next;
      el.hidden = !isTarget;
      el.classList.toggle('is-active', isTarget);
      el.classList.remove('is-entering');
    });

    var activeEl = $('.page-view[data-page="' + next + '"]');
    if (activeEl) {
      if (activeEl.classList.contains('rv')) activeEl.classList.add('is-in');
      $$('.rv', activeEl).forEach(function (n) { n.classList.add('is-in'); });
      if (opts.animate && !RM) {
        void activeEl.offsetWidth;
        activeEl.classList.add('is-entering');
        clearTimeout(pageEnterTimer);
        pageEnterTimer = setTimeout(function () { activeEl.classList.remove('is-entering'); }, 280);
      }
    }

    updateNavActive();
    if (opts.pushHash) {
      var newUrl = next === 'top'
        ? (window.location.pathname + window.location.search)
        : ('#' + next);
      if (window.history && window.history.pushState) {
        window.history.pushState({ page: next }, '', newUrl);
      } else {
        window.location.hash = next === 'top' ? '' : next;
      }
    }

    window.scrollTo(0, 0);
    if (hdr) hdr.classList.remove('is-compact');
    if (ctrl) ctrl.classList.remove('is-stuck');
    if (next === 'work') { updateStripBar(); requestAnimationFrame(updateStripBar); }
    resetCursorState();
  }

  function pageFromHash() {
    var h = (window.location.hash || '').replace(/^#/, '');
    return PAGES.indexOf(h) !== -1 ? h : 'top';
  }

  function initReveals() {
    revealActivePage();
  }

  /* Sticky ctrl border & compact header */
  var hdr = $('#hdr'), ctrl = $('#workCtrl');
  var scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    if (hdr) hdr.classList.toggle('is-compact', window.scrollY > 40);
    if (ctrl && activePage === 'work') {
      ctrl.classList.toggle('is-stuck', ctrl.getBoundingClientRect().top <= (hdr ? hdr.offsetHeight + 2 : 64));
    }
  }
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  window.addEventListener('resize', updateStripBar, { passive: true });
  window.addEventListener('popstate', function () {
    setPage(pageFromHash(), { pushHash: false, animate: true });
  });
  window.addEventListener('hashchange', function () {
    var target = pageFromHash();
    if (target !== activePage) setPage(target, { pushHash: false, animate: true });
  });

  /* Global clicks */
  var menuBtn = $('#menuBtn'), menu = $('#menu'), menuCloseTimer = null;
  function toggleMenu(force) {
    if (!menu || !menuBtn) return;
    var next = typeof force === 'boolean' ? force : menu.hidden;
    clearTimeout(menuCloseTimer);
    if (next) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
    } else {
      menu.classList.remove('is-open');
      menuCloseTimer = setTimeout(function () { menu.hidden = true; }, RM ? 10 : 220);
    }
    menuBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', next ? 'Close menu' : 'Open menu');
    document.documentElement.classList.toggle('is-modal', next);
    document.body.classList.toggle('is-modal', next);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { toggleMenu(); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggleMenu(false); });

  document.addEventListener('click', function (e) {
    var filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      activeFilter = filterBtn.getAttribute('data-filter');
      renderFilters();
      renderGallery(true);
      return;
    }
    var viewBtn = e.target.closest('[data-view-mode]');
    if (viewBtn) {
      activeView = viewBtn.getAttribute('data-view-mode');
      $$('[data-view-mode]').forEach(function (b) {
        var on = b === viewBtn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderGallery(true);
      return;
    }
    var openBtn = e.target.closest('[data-open-work]');
    if (openBtn) {
      if (stripDrag.moved) { stripDrag.moved = false; return; }
      openLightbox(openBtn.getAttribute('data-open-work'));
      return;
    }
    if (e.target.closest('[data-lb-close]')) {
      closeLightbox();
      return;
    }
    var faqBtn = e.target.closest('.faq__q');
    if (faqBtn) {
      var item = faqBtn.closest('.faq__i');
      var open = item.classList.toggle('is-open');
      faqBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    var quoteBtn = e.target.closest('[data-quote-msg]');
    if (quoteBtn) {
      var msgBox = $('#contactMessage');
      if (msgBox && !msgBox.value.trim()) msgBox.value = quoteBtn.getAttribute('data-quote-msg');
    }
    var pageLink = e.target.closest('a[href^="#"]');
    if (pageLink) {
      var targetId = (pageLink.getAttribute('href') || '').replace(/^#/, '');
      if (PAGES.indexOf(targetId) !== -1) {
        e.preventDefault();
        toggleMenu(false);
        if (targetId !== activePage) {
          setPage(targetId, { pushHash: true, animate: true });
        } else {
          window.scrollTo(0, 0);
        }
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleMenu(false);
    }
  });

  /* Boot */
  renderHeroCollage();
  renderFilters();
  renderGallery();
  renderProjects();
  renderCalendar();
  renderLab();
  renderProcess();
  renderPackages();
  renderTools();
  renderAbout();
  renderFaq();
  setPage(pageFromHash(), { pushHash: false, animate: false });
  initCursor();
  runLoader(initReveals);
})();
