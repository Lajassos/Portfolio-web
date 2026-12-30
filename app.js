/* AIMAN — Portfolio interactive renderer & lightbox */
(function () {
  'use strict';
  var D = window.PORTFOLIO_DATA;
  if (!D) return;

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

  /* 1. Hero 4-design collage */
  function renderHeroCollage() {
    var root = document.getElementById('heroCollage');
    if (!root) return;
    var items = D.work.filter(function (w) { return w.hero; }).slice(0, 4);
    root.innerHTML = items.map(function (w) {
      return (
        '<button type="button" class="collage__card" data-open-work="' + esc(w.id) + '" aria-label="Enlarge ' + esc(w.title) + '">' +
          '<div class="collage__img-wrap">' +
            '<img src="' + esc(w.file) + '" alt="' + esc(w.alt) + '" width="' + w.width + '" height="' + w.height + '" decoding="async" fetchpriority="high">' +
          '</div>' +
          '<div class="collage__cap"><span>' + esc(w.title) + '</span><span>↗</span></div>' +
        '</button>'
      );
    }).join('');
  }

  /* 2. Selected Designs filterable gallery (auto-hides empty categories) */
  var activeFilter = 'all';

  function renderFilters() {
    var root = document.getElementById('galleryFilters');
    if (!root) return;
    var visible = D.filters.filter(function (f) {
      if (f.id === 'all') return D.work.length > 0;
      return D.work.some(function (w) { return w.category === f.id; });
    });

    root.innerHTML = visible.map(function (f) {
      var count = f.id === 'all'
        ? D.work.length
        : D.work.filter(function (w) { return w.category === f.id; }).length;
      return (
        '<button type="button" class="filter-btn' + (activeFilter === f.id ? ' is-on' : '') + '" data-filter="' + esc(f.id) + '" aria-pressed="' + (activeFilter === f.id ? 'true' : 'false') + '">' +
          esc(f.label) + '<span class="filter-btn__count">(' + count + ')</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderGallery() {
    var root = document.getElementById('galleryGrid');
    if (!root) return;
    var items = activeFilter === 'all'
      ? D.work
      : D.work.filter(function (w) { return w.category === activeFilter; });

    root.innerHTML = items.map(function (w) {
      var aiTag = w.aiGenerated ? '<span class="pill pill--ai">AI-generated image</span>' : '';
      return (
        '<article class="work-card">' +
          '<button type="button" class="work-card__trigger" data-open-work="' + esc(w.id) + '" aria-label="Enlarge ' + esc(w.title) + '">' +
            '<img src="' + esc(w.file) + '" alt="' + esc(w.alt) + '" width="' + w.width + '" height="' + w.height + '" loading="lazy" decoding="async">' +
          '</button>' +
          '<div class="work-card__body">' +
            '<div class="work-card__top">' +
              '<span class="work-card__fmt">' + esc(w.formatLabel) + '</span>' +
              aiTag +
            '</div>' +
            '<h3 class="work-card__title">' + esc(w.title) + '</h3>' +
            '<p class="work-card__note">' + esc(w.note) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* 3. Concept Projects */
  function renderProjects() {
    var root = document.getElementById('projectsList');
    if (!root) return;
    root.innerHTML = D.conceptProjects.map(function (p) {
      var designs = p.workIds.map(workById).filter(Boolean);
      return (
        '<article class="project" id="project-' + esc(p.id) + '">' +
          '<div class="project__head">' +
            '<div>' +
              '<span class="pill">' + esc(p.badge) + '</span>' +
              '<h3 class="project__title">' + esc(p.title) + '</h3>' +
              '<p class="project__sub">' + esc(p.subtitle) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="project__meta-grid">' +
            '<div class="project__box"><h4>Hypothetical brief</h4><p>' + esc(p.brief) + '</p></div>' +
            '<div class="project__box"><h4>Target audience</h4><p>' + esc(p.audience) + '</p></div>' +
            '<div class="project__box"><h4>Goal</h4><p>' + esc(p.goal) + '</p></div>' +
          '</div>' +
          '<div class="project__box">' +
            '<h4>3 content pillars</h4>' +
            '<ul class="project__list">' + p.pillars.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div class="project__designs">' +
            designs.map(function (w) {
              return (
                '<button type="button" class="project__design-btn" data-open-work="' + esc(w.id) + '" aria-label="Enlarge ' + esc(w.title) + '">' +
                  '<img src="' + esc(w.file) + '" alt="' + esc(w.alt) + '" width="' + w.width + '" height="' + w.height + '" loading="lazy" decoding="async">' +
                  '<div class="project__design-cap">' + esc(w.title) + '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="project__bottom">' +
            '<div class="project__box">' +
              '<h4>3 sample captions</h4>' +
              '<div class="captions-stack">' +
                p.captions.map(function (c) {
                  return (
                    '<div class="caption-card">' +
                      '<div class="caption-card__lbl">' + esc(c.label) + '</div>' +
                      '<p class="caption-card__txt">' + esc(c.text) + '</p>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="project__box">' +
              '<h4>What I would measure</h4>' +
              '<ul class="project__list">' + p.metrics.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* 4. Sample 7-Day Content Calendar */
  function renderCalendar() {
    var root = document.getElementById('calendarGrid');
    if (!root) return;
    root.innerHTML = D.calendar.map(function (c) {
      return (
        '<article class="cal-card">' +
          '<div class="cal-card__top">' +
            '<span class="cal-card__day">' + esc(c.day) + '</span>' +
            '<span class="cal-card__fmt">' + esc(c.format) + '</span>' +
          '</div>' +
          '<div class="cal-card__row"><span class="cal-card__k">Topic</span><span class="cal-card__v">' + esc(c.topic) + '</span></div>' +
          '<div class="cal-card__row"><span class="cal-card__k">Hook</span><span class="cal-card__v">' + esc(c.hook) + '</span></div>' +
          '<div class="cal-card__row"><span class="cal-card__k">CTA</span><span class="cal-card__v">' + esc(c.cta) + '</span></div>' +
        '</article>'
      );
    }).join('');
  }

  /* 5. Hooks and Captions Lab */
  function renderLab() {
    var root = document.getElementById('labGrid');
    if (!root) return;
    root.innerHTML = D.captionLab.map(function (item) {
      return (
        '<article class="lab-card">' +
          '<div class="lab-card__tag">' + esc(item.tag) + '</div>' +
          '<div class="lab-card__block lab-card__block--weak">' +
            '<span class="lab-card__lbl">Before (weak)</span>' +
            '<p>' + esc(item.weak) + '</p>' +
          '</div>' +
          '<div class="lab-card__block lab-card__block--better">' +
            '<span class="lab-card__lbl">After (clearer)</span>' +
            '<p>' + esc(item.better) + '</p>' +
          '</div>' +
          '<p class="lab-card__why"><strong>Why:</strong> ' + esc(item.why) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  /* 6. How I Work */
  function renderProcess() {
    var root = document.getElementById('processGrid');
    if (!root) return;
    root.innerHTML = D.process.map(function (s) {
      return (
        '<article class="step-card">' +
          '<span class="step-card__num">' + esc(s.step) + '</span>' +
          '<h3 class="step-card__name">' + esc(s.name) + '</h3>' +
          '<p class="step-card__desc">' + esc(s.desc) + '</p>' +
          '<p class="step-card__deliv">' + esc(s.deliverable) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  /* 7. Starter Packages */
  function renderPackages() {
    var root = document.getElementById('packagesGrid');
    if (!root) return;
    root.innerHTML = D.packages.map(function (pkg) {
      return (
        '<article class="pkg-card">' +
          '<span class="eyebrow">' + esc(pkg.tag) + '</span>' +
          '<h3 class="pkg-card__title">' + esc(pkg.title) + '</h3>' +
          '<p class="pkg-card__sum">' + esc(pkg.summary) + '</p>' +
          '<ul class="pkg-card__list">' + pkg.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
          '<a href="#contact" class="btn btn--solid pkg-card__cta" data-quote-msg="' + esc(pkg.ctaMessage) + '">Ask for a quote</a>' +
        '</article>'
      );
    }).join('');
  }

  /* 8. Tools */
  function renderTools() {
    var root = document.getElementById('toolsGrid');
    if (!root) return;
    root.innerHTML = D.tools.map(function (t) {
      return (
        '<article class="tool-card">' +
          '<h3 class="tool-card__name">' + esc(t.name) + '</h3>' +
          '<span class="tool-card__role">' + esc(t.role) + '</span>' +
          '<p class="tool-card__rev">' + esc(t.review) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  /* 9. About */
  function renderAbout() {
    var h = document.getElementById('aboutHeading');
    var copy = document.getElementById('aboutCopy');
    if (h) h.textContent = D.about.heading;
    if (copy) {
      copy.innerHTML = D.about.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    }
  }

  /* 10. FAQ */
  function renderFaq() {
    var root = document.getElementById('faqList');
    if (!root) return;
    root.innerHTML = D.faqs.map(function (f) {
      return (
        '<details class="faq-item">' +
          '<summary>' + esc(f.q) + '</summary>' +
          '<p class="faq-item__a">' + esc(f.a) + '</p>' +
        '</details>'
      );
    }).join('');
  }

  /* Lightbox (ready for multi-slide carousels later; no swipe when only 1 slide exists) */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbTitle = document.getElementById('lbTitle');
  var lbFmt = document.getElementById('lbFmt');
  var lbNote = document.getElementById('lbNote');
  var lbAi = document.getElementById('lbAi');
  var lbNav = document.getElementById('lbSlidesNav');
  var lbCount = document.getElementById('lbSlideCount');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var currentItem = null;
  var currentSlide = 0;

  function updateLightboxSlide() {
    if (!currentItem || !lbImg) return;
    var slides = (currentItem.slides && currentItem.slides.length) ? currentItem.slides : [currentItem.file];
    var src = slides[currentSlide] || currentItem.file;
    lbImg.src = src;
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
    if (lbNote) lbNote.textContent = item.note;
    if (lbAi) lbAi.style.display = item.aiGenerated ? 'inline-flex' : 'none';
    updateLightboxSlide();
    lb.classList.add('is-open');
    document.body.classList.add('is-modal');
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('is-open');
    document.body.classList.remove('is-modal');
    currentItem = null;
  }

  if (lbPrev) {
    lbPrev.addEventListener('click', function () {
      if (!currentItem || !currentItem.slides || currentItem.slides.length <= 1) return;
      currentSlide = (currentSlide - 1 + currentItem.slides.length) % currentItem.slides.length;
      updateLightboxSlide();
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', function () {
      if (!currentItem || !currentItem.slides || currentItem.slides.length <= 1) return;
      currentSlide = (currentSlide + 1) % currentItem.slides.length;
      updateLightboxSlide();
    });
  }

  /* Global click delegation */
  document.addEventListener('click', function (e) {
    var filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      activeFilter = filterBtn.getAttribute('data-filter');
      renderFilters();
      renderGallery();
      return;
    }

    var openBtn = e.target.closest('[data-open-work]');
    if (openBtn) {
      openLightbox(openBtn.getAttribute('data-open-work'));
      return;
    }

    if (e.target.closest('#lbClose') || e.target === lb) {
      closeLightbox();
      return;
    }

    var quoteBtn = e.target.closest('[data-quote-msg]');
    if (quoteBtn) {
      var msgBox = document.getElementById('contactMessage');
      if (msgBox && !msgBox.value.trim()) {
        msgBox.value = quoteBtn.getAttribute('data-quote-msg');
      }
      return;
    }
  });

  /* Mobile drawer */
  var menuBtn = document.getElementById('menuBtn');
  var drawer = document.getElementById('mobileDrawer');
  function toggleDrawer(force) {
    if (!drawer || !menuBtn) return;
    var next = typeof force === 'boolean' ? force : !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', next);
    menuBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    menuBtn.textContent = next ? 'Close' : 'Menu';
    document.body.classList.toggle('is-modal', next);
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { toggleDrawer(); });
  }
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) toggleDrawer(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleDrawer(false);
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
})();
