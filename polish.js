/* AIMAN — Targeted UI & rendering polish (carousel card fit, SVG chip icons, clickable contact email). */
(function () {
  var CYCLE_SVG =
    '<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
    'style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">' +
    '<path d="M13.5 8a5.5 5.5 0 1 1-1.35-3.6"/>' +
    '<path d="M13.5 2.5v2.75h-2.75"/>' +
    '</svg>';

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

  function applyDomFixes(root) {
    upgradeChipIcons(root);
    upgradeContactEmail(root);
  }

  function init() {
    applyDomFixes(document);
    var view = document.getElementById('view');
    if (view && 'MutationObserver' in window) {
      new MutationObserver(function () {
        applyDomFixes(view);
      }).observe(view, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
