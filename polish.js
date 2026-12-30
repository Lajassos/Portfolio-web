/* AIMAN — Targeted UI, copy, accessibility & rendering polish. */
(function () {
  var CYCLE_SVG =
    '<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
    'style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">' +
    '<path d="M13.5 8a5.5 5.5 0 1 1-1.35-3.6"/>' +
    '<path d="M13.5 2.5v2.75h-2.75"/>' +
    '</svg>';

  var COPY_RULES = [
    [/\bcolour\b/g, 'color'],
    [/\bColour\b/g, 'Color'],
    [/\bsix shade\b/g, 'six-shade'],
    [/\bzero fee\b/g, 'zero-fee'],
    [/\b30 day\b/g, '30-day'],
    [/\bBrand voice\b/g, 'Brand-voice'],
    [/\bmicro creator\b/g, 'micro-creator'],
    [/\bmulti slide\b/g, 'multi-slide'],
    [/\bswipe through\b/g, 'swipe-through'],
    [/\b24 Hour Soft Sell\b/g, '24-Hour Soft-Sell'],
    [/\bbehind the scenes\b/g, 'behind-the-scenes'],
    [/\bmulti photo\b/g, 'multi-photo'],
    [/\bcheck ins\b/g, 'check-ins'],
    [/\bNine tile\b/g, 'Nine-tile'],
    [/\bnine tile\b/g, 'nine-tile'],
    [/\bfirst time\b/g, 'first-time'],
    [/\bprofile to follow\b/g, 'profile-to-follow']
  ];

  /* 1. Keep carousel plate titles cleanly inside the white inner 4:5 card frame */
  var M = window.MEDIA;
  if (M) {
    var TITLE_FIXES = {
      'fmt-carousel-lookbook': 'Lookbook Carousel',
      'noor-ugc': '36 Creator Collabs',
      'lume-swatches': '6 Shades in Daylight',
      'lume-carousel': '02 Rose vs 05 Berry'
    };
    var changed = false;
    Object.keys(TITLE_FIXES).forEach(function (k) {
      if (M[k] && M[k].title !== TITLE_FIXES[k]) {
        M[k].title = TITLE_FIXES[k];
        changed = true;
      }
    });
    if (changed && window.Plates && typeof window.Plates.redrawAll === 'function') {
      window.Plates.redrawAll();
    }
  }

  /* 2. Replace missing-glyph Unicode ↻ on #contact brief cyclers with crisp inline SVG */
  function upgradeChipIcons(root) {
    var icons = (root || document).querySelectorAll('.chip__i');
    for (var i = 0; i < icons.length; i++) {
      if (!icons[i].querySelector('svg')) {
        icons[i].innerHTML = CYCLE_SVG;
      }
    }
  }

  /* 3. Turn plain-text email below #contact form into a clickable mailto: link */
  function upgradeContactEmail(root) {
    var spans = (root || document).querySelectorAll('.letter__actions .t-meta');
    for (var i = 0; i < spans.length; i++) {
      var el = spans[i];
      if (el.querySelector('a')) continue;
      var match = (el.textContent || '').match(/^or email\s+([^\s]+@[^\s]+)$/i);
      if (match) {
        var addr = match[1];
        el.textContent = 'or email ';
        var a = document.createElement('a');
        a.className = 'arrlink ul';
        a.href = 'mailto:' + addr;
        a.textContent = addr;
        el.appendChild(a);
      }
    }
  }

  /* 4. Add semantic heading roles to section labels for accessibility */
  function upgradeSectionHeadings(root) {
    var lbls = (root || document).querySelectorAll('.sec__lbl');
    for (var i = 0; i < lbls.length; i++) {
      if (!lbls[i].hasAttribute('role')) {
        lbls[i].setAttribute('role', 'heading');
        lbls[i].setAttribute('aria-level', '2');
      }
    }
  }

  /* 5. Label timezones on #contact live clocks */
  function upgradeClockLabels(root) {
    var clocks = (root || document).querySelectorAll('[data-clock]');
    for (var i = 0; i < clocks.length; i++) {
      var tz = clocks[i].getAttribute('data-clock') || '';
      var card = clocks[i].parentElement;
      if (!card) continue;
      var lbl = card.querySelector('.desk__h .lbl');
      if (!lbl || lbl.getAttribute('data-tz-labeled')) continue;
      var tag = tz === 'Europe/London' ? 'UTC / London' : (tz === 'America/New_York' ? 'ET / New York' : tz);
      if (tag) {
        lbl.textContent = lbl.textContent.trim() + ' · ' + tag;
        lbl.setAttribute('data-tz-labeled', '1');
      }
    }
  }

  /* 6. Standardize US spelling & compound hyphens across rendered copy */
  function polishCopy(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.nodeName === 'SCRIPT' || parent.nodeName === 'STYLE') continue;
      var orig = node.nodeValue;
      if (!orig || orig.length < 6) continue;
      var next = orig;
      for (var r = 0; r < COPY_RULES.length; r++) {
        next = next.replace(COPY_RULES[r][0], COPY_RULES[r][1]);
      }
      if (next !== orig) node.nodeValue = next;
    }
  }

  function applyDomFixes(root) {
    upgradeChipIcons(root);
    upgradeContactEmail(root);
    upgradeSectionHeadings(root);
    upgradeClockLabels(root);
    polishCopy(root);
  }

  function init() {
    var view = document.getElementById('view');
    applyDomFixes(view || document.body);
    if (view && 'MutationObserver' in window) {
      var busy = false;
      new MutationObserver(function () {
        if (busy) return;
        busy = true;
        try { applyDomFixes(view); } finally { busy = false; }
      }).observe(view, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
