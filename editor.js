/* AIMAN — Private Owner Studio (#edit) & Browser-Local Customization Store.
   Classic script loaded after data.js, plates.js, media_override.js and before app.js.
   Exposes window.AIMAN_STORE and window.AIMAN_EDITOR. */
(function () {
  'use strict';

  var STORAGE_KEY = 'aiman_portfolio_v1';
  var PIN_KEY = 'aiman_owner_pin_v1';
  var SESSION_KEY = 'aiman_owner_unlocked_v1';

  var D = window.AIMAN_DATA;
  var MEDIA = window.MEDIA;
  var Plates = window.Plates;

  if (!D || !MEDIA) return;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slugify(str) {
    return String(str || 'campaign')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('campaign-' + Date.now().toString(36));
  }
  function isSafeImageUrl(url) {
    if (!url || typeof url !== 'string') return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    return (
      trimmed.indexOf('data:image/') === 0 ||
      trimmed.indexOf('https://') === 0 ||
      trimmed.indexOf('http://') === 0 ||
      trimmed.indexOf('src/assets/') === 0 ||
      trimmed.indexOf('./src/assets/') === 0 ||
      trimmed.indexOf('/src/assets/') === 0
    );
  }

  /* Immutable snapshots of built-in defaults */
  var DEFAULT_DATA = clone(D);
  var DEFAULT_MEDIA = {};
  Object.keys(MEDIA).forEach(function (k) {
    DEFAULT_MEDIA[k] = {
      imageUrl: MEDIA[k].imageUrl || null,
      alt: MEDIA[k].alt || '',
      ratio: MEDIA[k].ratio || 0.8,
      kind: MEDIA[k].kind || 'grid3x3',
      palette: MEDIA[k].palette ? MEDIA[k].palette.slice() : ['#E6C1EC', '#171111', '#3A2C3C', '#F7F3F8'],
      title: MEDIA[k].title || '',
      subtitle: MEDIA[k].subtitle || ''
    };
  });

  var mediaOverrides = {};

  function ensurePlateExists(key, fallbackMeta) {
    if (!key) return;
    if (!MEDIA[key]) {
      MEDIA[key] = {
        imageUrl: null,
        kind: (fallbackMeta && fallbackMeta.kind) || 'grid3x3',
        palette: (fallbackMeta && fallbackMeta.palette) || ['#E6C1EC', '#171111', '#3A2C3C', '#F7F3F8'],
        ratio: (fallbackMeta && fallbackMeta.ratio) || 0.8,
        title: (fallbackMeta && fallbackMeta.title) || 'Custom Visual',
        subtitle: (fallbackMeta && fallbackMeta.subtitle) || 'Instagram & Facebook · Organic',
        alt: (fallbackMeta && fallbackMeta.alt) || 'Custom editorial image'
      };
    }
  }

  function applyMediaOverrides(overrides) {
    mediaOverrides = {};
    /* First reset all known default keys to their default media */
    Object.keys(DEFAULT_MEDIA).forEach(function (k) {
      if (!MEDIA[k]) MEDIA[k] = clone(DEFAULT_MEDIA[k]);
      MEDIA[k].imageUrl = DEFAULT_MEDIA[k].imageUrl;
      MEDIA[k].alt = DEFAULT_MEDIA[k].alt;
    });
    /* Ensure custom project/format plate keys exist */
    (D.projects || []).forEach(function (p) {
      var heroKey = p.plates && p.plates[0];
      ensurePlateExists(heroKey, { kind: 'grid3x3', ratio: 3 / 4, title: p.title, subtitle: p.sector + ' · ' + p.city, alt: p.title });
      (p.plates || []).slice(1).forEach(function (pk, idx) {
        var kinds = ['grid3x3', 'reel', 'calendar', 'carousel', 'facebook', 'metrics'];
        ensurePlateExists(pk, { kind: kinds[idx % kinds.length], ratio: 4 / 5, title: p.title, subtitle: p.kpiTag || 'Organic Campaign', alt: p.title + ' visual ' + (idx + 2) });
      });
    });
    (D.formats || []).forEach(function (f) {
      ensurePlateExists(f.plate, { kind: f.isReel ? 'reel' : 'carousel', ratio: f.isReel ? 9 / 13 : 4 / 5, title: f.title, subtitle: f.kpi, alt: f.title });
    });
    /* Apply valid saved overrides */
    if (overrides && typeof overrides === 'object') {
      Object.keys(overrides).forEach(function (k) {
        var o = overrides[k];
        if (!o || typeof o !== 'object') return;
        ensurePlateExists(k, { title: o.alt || k });
        var rec = {};
        if (o.imageUrl === null) {
          MEDIA[k].imageUrl = null;
          rec.imageUrl = null;
        } else if (typeof o.imageUrl === 'string' && isSafeImageUrl(o.imageUrl)) {
          MEDIA[k].imageUrl = o.imageUrl.trim();
          rec.imageUrl = o.imageUrl.trim();
        }
        if (typeof o.alt === 'string' && o.alt.trim()) {
          MEDIA[k].alt = o.alt.trim();
          rec.alt = o.alt.trim();
        }
        if (Object.keys(rec).length) mediaOverrides[k] = rec;
      });
    }
  }

  function applyDataObject(nextData) {
    if (!nextData || typeof nextData !== 'object') return;
    Object.keys(DEFAULT_DATA).forEach(function (key) {
      if (nextData[key] !== undefined) {
        D[key] = clone(nextData[key]);
      } else {
        D[key] = clone(DEFAULT_DATA[key]);
      }
    });
    /* Ensure studio subfields exist for backwards compatibility */
    Object.keys(DEFAULT_DATA.studio).forEach(function (sk) {
      if (D.studio[sk] === undefined) D.studio[sk] = clone(DEFAULT_DATA.studio[sk]);
    });
  }

  function syncChrome() {
    var brand = (D.studio && D.studio.name) || 'Aiman';
    var email = (D.studio && D.studio.email) || '';
    var handle = (D.studio && D.studio.handle) || '';
    var platforms = (D.studio && D.studio.platforms) || '';
    var elBrand = document.getElementById('hdrBrand');
    if (elBrand) elBrand.textContent = brand.toUpperCase();
    var elFtrPlat = document.getElementById('ftrPlatforms');
    if (elFtrPlat) elFtrPlat.textContent = platforms;
    var elFtrEmail = document.getElementById('ftrEmail');
    if (elFtrEmail) elFtrEmail.innerHTML = esc(email) + ' <span aria-hidden="true">→</span>';
    var elFtrHandle = document.getElementById('ftrHandle');
    if (elFtrHandle) elFtrHandle.textContent = handle + ' · Retainers & Audits';
    var elFtrCopy = document.getElementById('ftrCopy');
    if (elFtrCopy) elFtrCopy.textContent = brand + ' — Independent Organic Social Media Management';
    var elMenuFoot = document.getElementById('menuFoot');
    if (elMenuFoot) elMenuFoot.innerHTML = esc(email) + '<br>' + esc(platforms);
  }

  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        applyMediaOverrides({});
        syncChrome();
        return;
      }
      var parsed = JSON.parse(raw);
      if (parsed && parsed.data) applyDataObject(parsed.data);
      applyMediaOverrides((parsed && parsed.media) || {});
      syncChrome();
    } catch (e) {
      applyMediaOverrides({});
      syncChrome();
    }
  }

  function saveAll(draftData, draftMedia) {
    var payload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      data: clone(draftData),
      media: clone(draftMedia)
    };
    var serialized = JSON.stringify(payload);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (err) {
      return { ok: false, error: 'Browser storage is full. Try removing or replacing a large custom photo, or export a JSON backup.' };
    }
    applyDataObject(draftData);
    applyMediaOverrides(draftMedia);
    syncChrome();
    if (Plates && Plates.redrawAll) Plates.redrawAll();
    return { ok: true, bytes: serialized.length };
  }

  function resetAll() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    applyDataObject(DEFAULT_DATA);
    applyMediaOverrides({});
    syncChrome();
    if (Plates && Plates.redrawAll) Plates.redrawAll();
  }

  function storageUsageLabel() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY) || '';
      var kb = (raw.length * 2) / 1024;
      if (kb < 1) return 'Default (0 KB customized)';
      if (kb < 1024) return kb.toFixed(0) + ' KB saved in this browser';
      return (kb / 1024).toFixed(2) + ' MB saved in this browser';
    } catch (e) {
      return 'Local storage unavailable';
    }
  }

  /* Hydrate immediately on boot before app.js runs */
  loadSaved();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncChrome);
  }

  /* ---------------- PIN hashing & session auth ---------------- */
  function hashPin(pin) {
    var salted = 'aiman-studio-v1::' + String(pin);
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('00' + b.toString(16)).slice(-2);
        }).join('');
      });
    }
    /* Deterministic fallback hash */
    var h = 2166136261;
    for (var i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Promise.resolve('fb_' + (h >>> 0).toString(16));
  }

  function hasPin() {
    try { return !!localStorage.getItem(PIN_KEY); } catch (e) { return false; }
  }
  function isUnlocked() {
    try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) { return false; }
  }
  function setUnlocked(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_KEY, '1');
      else sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  /* ---------------- Client-side image compression ---------------- */
  function compressImageFile(file, maxEdge, quality) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('Please choose a valid image file (JPG, PNG, or WebP).'));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Could not read that image file.')); };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () { reject(new Error('Image format could not be decoded.')); };
        img.onload = function () {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var limit = maxEdge || 1400;
          var scale = Math.min(1, limit / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var cv = document.createElement('canvas');
          cv.width = cw;
          cv.height = ch;
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, cw, ch);
          ctx.drawImage(img, 0, 0, cw, ch);
          try {
            var dataUrl = cv.toDataURL('image/jpeg', quality || 0.84);
            resolve({ dataUrl: dataUrl, width: cw, height: ch, ratio: cw / ch });
          } catch (err) {
            reject(new Error('Could not compress image.'));
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* =========================================================
     OWNER STUDIO UI CONTROLLER (#edit)
     ========================================================= */
  var ui = {
    tab: 'profile',
    campaignIdx: 0,
    formatIdx: 0,
    dirty: false,
    confirmDeleteCamp: false,
    confirmDeleteFmt: false,
    confirmReset: false,
    draftData: null,
    draftMedia: null
  };

  function initDraft() {
    ui.draftData = clone(D);
    ui.draftMedia = clone(mediaOverrides);
    ui.dirty = false;
    ui.confirmDeleteCamp = false;
    ui.confirmDeleteFmt = false;
    ui.confirmReset = false;
    if (ui.campaignIdx >= ui.draftData.projects.length) ui.campaignIdx = 0;
    if (ui.formatIdx >= ui.draftData.formats.length) ui.formatIdx = 0;
  }

  function markDirty(host) {
    ui.dirty = true;
    var status = host.querySelector('#edStatus');
    if (status) {
      status.textContent = 'Unsaved changes';
      status.classList.add('is-dirty');
    }
  }

  function effectivePhotoUrl(key) {
    if (ui.draftMedia && ui.draftMedia[key] && ui.draftMedia[key].imageUrl !== undefined) {
      return ui.draftMedia[key].imageUrl;
    }
    if (DEFAULT_MEDIA[key]) return DEFAULT_MEDIA[key].imageUrl;
    return null;
  }

  function effectivePhotoAlt(key) {
    if (ui.draftMedia && ui.draftMedia[key] && ui.draftMedia[key].alt) {
      return ui.draftMedia[key].alt;
    }
    if (DEFAULT_MEDIA[key]) return DEFAULT_MEDIA[key].alt;
    return (MEDIA[key] && MEDIA[key].alt) || '';
  }

  function renderPinGate(host, helpers) {
    var setupMode = !hasPin();
    host.innerHTML =
      '<section class="ed-gate wrap grid12">' +
        '<div class="ed-gate__card">' +
          '<div class="lbl">Private Owner Studio</div>' +
          '<h1 class="t-d ed-gate__title">' + (setupMode ? 'Create your private Owner PIN' : 'Enter your Owner PIN to edit') + '</h1>' +
          '<p class="ed-gate__sub muted">' +
            (setupMode
              ? 'Choose a 4 to 8 digit PIN to protect your portfolio editor in this browser. You can change it or export a JSON backup anytime.'
              : 'Unlock Aiman’s Owner Studio to edit texts, metrics, campaigns, Reels formats, photos, and FAQ.') +
          '</p>' +
          '<form class="ed-gate__form" id="pinForm" novalidate>' +
            '<label class="ed-field"><span>' + (setupMode ? 'New Owner PIN (4–8 digits)' : 'Owner PIN') + '</span>' +
              '<input type="password" inputmode="numeric" pattern="[0-9]*" minlength="4" maxlength="8" name="pin" autocomplete="off" placeholder="••••" required>' +
            '</label>' +
            (setupMode
              ? '<label class="ed-field"><span>Confirm PIN</span>' +
                  '<input type="password" inputmode="numeric" pattern="[0-9]*" minlength="4" maxlength="8" name="pin2" autocomplete="off" placeholder="••••" required>' +
                '</label>'
              : '') +
            '<div class="ed-gate__err" id="pinErr" role="alert"></div>' +
            '<div class="ed-gate__actions">' +
              '<button type="submit" class="btn-signal">' + (setupMode ? 'Set PIN & Open Studio →' : 'Unlock Studio →') + '</button>' +
              '<a class="arrlink ul" href="#home">Back to portfolio <span aria-hidden="true">→</span></a>' +
            '</div>' +
          '</form>' +
          '<p class="ed-gate__note t-meta muted">Browser-local editor: edits stay on this device until you export a JSON backup to move between devices.</p>' +
        '</div>' +
      '</section>';

    var form = host.querySelector('#pinForm');
    var errEl = host.querySelector('#pinErr');
    var pinInput = form.elements.namedItem('pin');
    if (pinInput) pinInput.focus();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errEl.textContent = '';
      var p1 = (form.elements.namedItem('pin').value || '').trim();
      if (!/^\d{4,8}$/.test(p1)) {
        errEl.textContent = 'Please enter 4 to 8 digits.';
        return;
      }
      if (setupMode) {
        var p2 = (form.elements.namedItem('pin2').value || '').trim();
        if (p1 !== p2) {
          errEl.textContent = 'Those PINs do not match. Try again.';
          return;
        }
        hashPin(p1).then(function (digest) {
          try { localStorage.setItem(PIN_KEY, digest); } catch (err) {}
          setUnlocked(true);
          initDraft();
          helpers.toast('Owner PIN set — welcome to your studio');
          renderStudio(host, helpers);
        });
      } else {
        hashPin(p1).then(function (digest) {
          var saved = '';
          try { saved = localStorage.getItem(PIN_KEY) || ''; } catch (err) {}
          if (digest === saved) {
            setUnlocked(true);
            initDraft();
            helpers.toast('Owner Studio unlocked');
            renderStudio(host, helpers);
          } else {
            errEl.textContent = 'Incorrect PIN. Please try again.';
            form.elements.namedItem('pin').value = '';
            form.elements.namedItem('pin').focus();
          }
        });
      }
    });
  }

  /* ---------------- Tab Builders ---------------- */
  function renderProfileTab() {
    var s = ui.draftData.studio;
    var metrics = ui.draftData.heroMetrics || [];
    var cur = ui.draftData.currently || [];
    var svcs = ui.draftData.services || [];

    return '' +
      '<div class="ed-section">' +
        '<h2 class="ed-h2">Brand Identity &amp; Hero</h2>' +
        '<div class="ed-grid2">' +
          '<label class="ed-field"><span>Your Name / Header Wordmark</span><input data-bind="studio.name" value="' + esc(s.name) + '"></label>' +
          '<label class="ed-field"><span>Social Handle</span><input data-bind="studio.handle" value="' + esc(s.handle) + '"></label>' +
          '<label class="ed-field"><span>Contact Email</span><input type="email" data-bind="studio.email" value="' + esc(s.email) + '"></label>' +
          '<label class="ed-field"><span>Platforms Summary</span><input data-bind="studio.platforms" value="' + esc(s.platforms) + '"></label>' +
        '</div>' +
        '<label class="ed-field"><span>Hero Positioning Statement</span><textarea rows="2" data-bind="studio.line">' + esc(s.line) + '</textarea></label>' +
        '<label class="ed-field"><span>Booking Availability Line</span><input data-bind="studio.availability" value="' + esc(s.availability) + '"></label>' +
        '<label class="ed-field"><span>Home Approach Statement</span><textarea rows="3" data-bind="studio.approachStatement">' + esc(s.approachStatement) + '</textarea></label>' +
        '<label class="ed-field"><span>Home Closing CTA Headline</span><input data-bind="studio.homeCta" value="' + esc(s.homeCta) + '"></label>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Hero Organic Metrics (4 Columns)</h2>' +
        '<div class="ed-grid2">' +
          metrics.map(function (m, i) {
            return '<div class="ed-card-mini">' +
              '<div class="lbl">Metric 0' + (i + 1) + '</div>' +
              '<label class="ed-field"><span>Number</span><input data-metric-n="' + i + '" value="' + esc(m.n) + '"></label>' +
              '<label class="ed-field"><span>Description</span><input data-metric-k="' + i + '" value="' + esc(m.k) + '"></label>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Currently Working On (Top Hero List)</h2>' +
        '<div class="ed-stack">' +
          cur.map(function (c, i) {
            return '<div class="ed-row-inline">' +
              '<label class="ed-field"><span>Verb</span><input data-cur-k="' + i + '" value="' + esc(c.k) + '"></label>' +
              '<label class="ed-field"><span>Activity</span><input data-cur-v="' + i + '" value="' + esc(c.v) + '"></label>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<div class="ed-section__bar"><h2 class="ed-h2">Organic Services</h2><button type="button" class="ed-btn-sm" id="addServiceBtn">+ Add Service</button></div>' +
        '<div class="ed-stack">' +
          svcs.map(function (sv, i) {
            return '<div class="ed-card-mini">' +
              '<div class="ed-card-mini__top"><span class="lbl">Service 0' + (i + 1) + '</span>' +
              (svcs.length > 1 ? '<button type="button" class="ed-link-danger" data-del-svc="' + i + '">Remove</button>' : '') + '</div>' +
              '<label class="ed-field"><span>Title</span><input data-svc-label="' + i + '" value="' + esc(sv.label) + '"></label>' +
              '<label class="ed-field"><span>Deliverables (comma-separated)</span><textarea rows="2" data-svc-items="' + i + '">' + esc((sv.items || []).join(', ')) + '</textarea></label>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function renderCampaignsTab() {
    var list = ui.draftData.projects || [];
    if (!list.length) {
      return '<div class="ed-section"><p class="muted">No campaigns yet.</p><button type="button" class="btn-signal" id="addCampBtn" style="margin-top:16px">+ Add First Campaign</button></div>';
    }
    var idx = Math.min(ui.campaignIdx, list.length - 1);
    ui.campaignIdx = idx;
    var p = list[idx];
    var heroKey = p.plates && p.plates[0];
    var photoUrl = effectivePhotoUrl(heroKey);

    var briefText = (p.sections && p.sections[0] && p.sections[0].body) ? p.sections[0].body.join('\n\n') : '';
    var approachText = (p.sections && p.sections[1] && p.sections[1].body) ? p.sections[1].body.join('\n\n') : '';
    var systemText = (p.sections && p.sections[2] && p.sections[2].body) ? p.sections[2].body.join('\n\n') : '';

    return '' +
      '<div class="ed-split">' +
        '<aside class="ed-sidebar">' +
          '<div class="ed-section__bar"><span class="lbl">Campaigns (' + list.length + ')</span><button type="button" class="ed-btn-sm" id="addCampBtn">+ Add</button></div>' +
          '<div class="ed-list">' +
            list.map(function (item, i) {
              return '<button type="button" class="ed-list__item' + (i === idx ? ' is-on' : '') + '" data-pick-camp="' + i + '">' +
                '<span class="ed-list__t">' + esc(item.title) + '</span>' +
                '<span class="ed-list__m tnum">' + esc(item.year) + ' · ' + esc(item.sector) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</aside>' +
        '<div class="ed-main">' +
          '<div class="ed-section__bar">' +
            '<h2 class="ed-h2">' + esc(p.title) + '</h2>' +
            '<div class="ed-bar-actions">' +
              '<a class="ed-btn-sm" href="#case/' + esc(p.slug) + '">Preview Case ↗</a>' +
              (list.length > 1
                ? (ui.confirmDeleteCamp
                    ? '<button type="button" class="ed-btn-sm ed-btn-danger" id="confirmDelCampBtn">Confirm Delete</button><button type="button" class="ed-btn-sm" id="cancelDelCampBtn">Cancel</button>'
                    : '<button type="button" class="ed-btn-sm" id="delCampBtn">Delete</button>')
                : '') +
            '</div>' +
          '</div>' +

          '<div class="ed-photo-inline">' +
            '<div class="ed-photo-thumb" id="campPhotoThumb">' +
              (photoUrl ? '<img src="' + esc(photoUrl) + '" alt="' + esc(p.title) + '" referrerpolicy="no-referrer">' : '<div class="ed-photo-fallback">Procedural Editorial Plate</div>') +
            '</div>' +
            '<div class="ed-photo-controls">' +
              '<div class="lbl">Campaign Cover Photo</div>' +
              '<p class="t-meta muted">Upload a photo from your phone or laptop (auto-compressed for crisp speed) or paste a direct image URL.</p>' +
              '<div class="ed-photo-btns">' +
                '<label class="ed-btn-sm ed-upload-lbl">Upload Photo<input type="file" accept="image/*" data-upload-key="' + esc(heroKey) + '" hidden></label>' +
                '<button type="button" class="ed-btn-sm" data-reset-photo="' + esc(heroKey) + '">Restore Default</button>' +
              '</div>' +
              '<div class="ed-url-row">' +
                '<input type="url" placeholder="https://... image URL" value="' + esc(photoUrl && photoUrl.indexOf('data:') !== 0 ? photoUrl : '') + '" data-url-input="' + esc(heroKey) + '">' +
                '<button type="button" class="ed-btn-sm" data-url-apply="' + esc(heroKey) + '">Apply URL</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Campaign Title</span><input data-camp="title" value="' + esc(p.title) + '"></label>' +
            '<label class="ed-field"><span>Client &amp; Descriptor</span><input data-camp="client" value="' + esc(p.client) + '"></label>' +
            '<label class="ed-field"><span>Year</span><input type="number" data-camp="year" value="' + esc(p.year) + '"></label>' +
            '<label class="ed-field"><span>Category (Fashion / Beauty / Lifestyle)</span><input data-camp="sector" value="' + esc(p.sector) + '"></label>' +
            '<label class="ed-field"><span>Channel Label (e.g. IG &amp; FB)</span><input data-camp="city" value="' + esc(p.city) + '"></label>' +
            '<label class="ed-field"><span>KPI Highlight Strip</span><input data-camp="kpiTag" value="' + esc(p.kpiTag || '') + '"></label>' +
          '</div>' +

          '<div class="ed-field">' +
            '<span>Disciplines</span>' +
            '<div class="ed-checks">' +
              ui.draftData.disciplines.map(function (d) {
                var checked = (p.disc || []).indexOf(d.id) >= 0;
                return '<label class="ed-check"><input type="checkbox" data-camp-disc="' + esc(d.id) + '"' + (checked ? ' checked' : '') + '><span>' + esc(d.label) + '</span></label>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<label class="ed-field"><span>Hero Lede Sentence</span><textarea rows="2" data-camp="lede">' + esc(p.lede) + '</textarea></label>' +
          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Role</span><input data-camp-meta="role" value="' + esc((p.meta && p.meta.role) || '') + '"></label>' +
            '<label class="ed-field"><span>Retainer Duration</span><input data-camp-meta="duration" value="' + esc((p.meta && p.meta.duration) || '') + '"></label>' +
          '</div>' +

          '<label class="ed-field"><span>Brief</span><textarea rows="3" data-camp-sec="0">' + esc(briefText) + '</textarea></label>' +
          '<label class="ed-field"><span>Approach (blank line = new paragraph)</span><textarea rows="4" data-camp-sec="1">' + esc(approachText) + '</textarea></label>' +
          '<label class="ed-field"><span>System</span><textarea rows="3" data-camp-sec="2">' + esc(systemText) + '</textarea></label>' +

          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Client Quote</span><textarea rows="2" data-camp-quote="text">' + esc((p.quote && p.quote.text) || '') + '</textarea></label>' +
            '<label class="ed-field"><span>Quote Attribution</span><input data-camp-quote="by" value="' + esc((p.quote && p.quote.by) || '') + '"></label>' +
          '</div>' +

          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Caption Specimen Headline</span><input data-camp-spec="glyph" value="' + esc((p.specimen && p.specimen.glyph) || '') + '"></label>' +
            '<label class="ed-field"><span>Specimen Label</span><input data-camp-spec="set" value="' + esc((p.specimen && p.specimen.set) || '') + '"></label>' +
          '</div>' +
          '<label class="ed-field"><span>Sample Brand Caption</span><textarea rows="2" data-camp-spec="sample">' + esc((p.specimen && p.specimen.sample) || '') + '</textarea></label>' +

          '<div class="ed-subhead">Organic Outcomes (3 Key Results)</div>' +
          '<div class="ed-grid3">' +
            (p.outcomes || []).map(function (o, oi) {
              return '<div class="ed-card-mini">' +
                '<label class="ed-field"><span>Metric</span><input data-camp-out-n="' + oi + '" value="' + esc(o.n) + '"></label>' +
                '<label class="ed-field"><span>Label</span><input data-camp-out-l="' + oi + '" value="' + esc(o.label) + '"></label>' +
              '</div>';
            }).join('') +
          '</div>' +

          '<div class="ed-subhead">Feed Colour Palette</div>' +
          '<div class="ed-grid2">' +
            (p.swatches || []).map(function (sw, si) {
              return '<div class="ed-swatch-row">' +
                '<span class="ed-swatch-dot" style="background:' + esc(sw.hex) + '"></span>' +
                '<input data-camp-sw-n="' + si + '" value="' + esc(sw.name) + '" placeholder="Name">' +
                '<input class="tnum" data-camp-sw-h="' + si + '" value="' + esc(sw.hex) + '" placeholder="#000000">' +
              '</div>';
            }).join('') +
          '</div>' +

          '<label class="ed-field"><span>Credits (one per line)</span><textarea rows="3" data-camp-credits="1">' + esc((p.credits || []).join('\n')) + '</textarea></label>' +
        '</div>' +
      '</div>';
  }

  function renderFormatsTab() {
    var list = ui.draftData.formats || [];
    if (!list.length) {
      return '<div class="ed-section"><p class="muted">No formats yet.</p><button type="button" class="btn-signal" id="addFmtBtn" style="margin-top:16px">+ Add First Format</button></div>';
    }
    var idx = Math.min(ui.formatIdx, list.length - 1);
    ui.formatIdx = idx;
    var f = list[idx];
    var photoUrl = effectivePhotoUrl(f.plate);
    var cats = ['Reels', 'Carousels', 'Stories', 'Facebook'];

    return '' +
      '<div class="ed-split">' +
        '<aside class="ed-sidebar">' +
          '<div class="ed-section__bar"><span class="lbl">Formats (' + list.length + ')</span><button type="button" class="ed-btn-sm" id="addFmtBtn">+ Add</button></div>' +
          '<div class="ed-list">' +
            list.map(function (item, i) {
              return '<button type="button" class="ed-list__item' + (i === idx ? ' is-on' : '') + '" data-pick-fmt="' + i + '">' +
                '<span class="ed-list__t">' + esc(item.title) + '</span>' +
                '<span class="ed-list__m tnum">' + esc(item.code) + ' · ' + esc(item.category) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</aside>' +
        '<div class="ed-main">' +
          '<div class="ed-section__bar">' +
            '<h2 class="ed-h2">' + esc(f.title) + '</h2>' +
            '<div class="ed-bar-actions">' +
              '<a class="ed-btn-sm" href="#formats">View Gallery ↗</a>' +
              (list.length > 1
                ? (ui.confirmDeleteFmt
                    ? '<button type="button" class="ed-btn-sm ed-btn-danger" id="confirmDelFmtBtn">Confirm Delete</button><button type="button" class="ed-btn-sm" id="cancelDelFmtBtn">Cancel</button>'
                    : '<button type="button" class="ed-btn-sm" id="delFmtBtn">Delete</button>')
                : '') +
            '</div>' +
          '</div>' +

          '<div class="ed-photo-inline">' +
            '<div class="ed-photo-thumb">' +
              (photoUrl ? '<img src="' + esc(photoUrl) + '" alt="' + esc(f.title) + '" referrerpolicy="no-referrer">' : '<div class="ed-photo-fallback">Procedural Format Card</div>') +
            '</div>' +
            '<div class="ed-photo-controls">' +
              '<div class="lbl">Format / Reel Preview Image</div>' +
              '<p class="t-meta muted">Upload a Reel cover screenshot, carousel slide, or Story preview image — or keep the clean Swiss diagram.</p>' +
              '<div class="ed-photo-btns">' +
                '<label class="ed-btn-sm ed-upload-lbl">Upload Image<input type="file" accept="image/*" data-upload-key="' + esc(f.plate) + '" hidden></label>' +
                '<button type="button" class="ed-btn-sm" data-reset-photo="' + esc(f.plate) + '">Use Default Diagram</button>' +
              '</div>' +
              '<div class="ed-url-row">' +
                '<input type="url" placeholder="https://... image URL" value="' + esc(photoUrl && photoUrl.indexOf('data:') !== 0 ? photoUrl : '') + '" data-url-input="' + esc(f.plate) + '">' +
                '<button type="button" class="ed-btn-sm" data-url-apply="' + esc(f.plate) + '">Apply URL</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Format Title</span><input data-fmt="title" value="' + esc(f.title) + '"></label>' +
            '<label class="ed-field"><span>Code (e.g. FM-01)</span><input data-fmt="code" value="' + esc(f.code) + '"></label>' +
            '<label class="ed-field"><span>Filter Category</span><select data-fmt="category">' +
              cats.map(function (c) { return '<option value="' + c + '"' + (f.category === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
            '</select></label>' +
            '<label class="ed-field"><span>Platform Label</span><input data-fmt="platform" value="' + esc(f.platform) + '"></label>' +
            '<label class="ed-field"><span>Aspect Ratio (9:16 or 4:5)</span><input data-fmt="ratio" value="' + esc(f.ratio) + '"></label>' +
            '<label class="ed-field"><span>KPI Benchmark</span><input data-fmt="kpi" value="' + esc(f.kpi) + '"></label>' +
            '<label class="ed-field"><span>Cadence</span><input data-fmt="cadence" value="' + esc(f.cadence) + '"></label>' +
            '<label class="ed-field"><span>Duration / Slides</span><input data-fmt="duration" value="' + esc(f.duration) + '"></label>' +
          '</div>' +

          '<div class="ed-grid2">' +
            '<label class="ed-field"><span>Linked Campaign Case Study</span><select data-fmt="caseSlug">' +
              (ui.draftData.projects || []).map(function (p) {
                return '<option value="' + esc(p.slug) + '"' + (f.caseSlug === p.slug ? ' selected' : '') + '>' + esc(p.title) + '</option>';
              }).join('') +
            '</select></label>' +
            '<label class="ed-check ed-check--solo"><input type="checkbox" data-fmt-reel="1"' + (f.isReel ? ' checked' : '') + '><span>Vertical 9:16 Reel frame in Gallery &amp; Lightbox</span></label>' +
          '</div>' +

          '<label class="ed-field"><span>Card Summary</span><textarea rows="2" data-fmt="summary">' + esc(f.summary) + '</textarea></label>' +
          '<label class="ed-field"><span>Why It Works Organically (Blueprint &amp; Lightbox)</span><textarea rows="3" data-fmt="detail">' + esc(f.detail) + '</textarea></label>' +
          '<label class="ed-field"><span>Hook &amp; Sequence Beats (one beat per line)</span><textarea rows="4" data-fmt-beats="1">' + esc((f.beats || []).join('\n')) + '</textarea></label>' +
        '</div>' +
      '</div>';
  }

  function renderPhotosTab() {
    var slots = [{ key: 'studio-desk', group: 'About Page', label: 'Aiman Studio Desk Photo' }];
    (ui.draftData.projects || []).forEach(function (p) {
      if (p.plates && p.plates[0]) {
        slots.push({ key: p.plates[0], group: 'Campaign Cover', label: p.title });
      }
    });
    (ui.draftData.formats || []).forEach(function (f) {
      if (f.plate) {
        slots.push({ key: f.plate, group: 'Format / Reel Card', label: f.code + ' · ' + f.title });
      }
    });

    return '' +
      '<div class="ed-section">' +
        '<h2 class="ed-h2">All Portfolio Photos &amp; Visual Slots</h2>' +
        '<p class="muted" style="margin-bottom:24px">Swap any campaign cover, format preview, or your studio desk photo below. Uploaded images are automatically resized and compressed so everything stays crisp and fast.</p>' +
        '<div class="ed-photo-grid">' +
          slots.map(function (sl) {
            var url = effectivePhotoUrl(sl.key);
            var alt = effectivePhotoAlt(sl.key);
            var isCustom = !!(ui.draftMedia && ui.draftMedia[sl.key] && ui.draftMedia[sl.key].imageUrl !== undefined);
            return '<article class="ed-photo-card">' +
              '<div class="ed-photo-card__top"><span class="lbl">' + esc(sl.group) + '</span><span class="t-meta muted">' + (isCustom ? 'Custom' : 'Default') + '</span></div>' +
              '<div class="ed-photo-card__img">' +
                (url ? '<img src="' + esc(url) + '" alt="' + esc(alt) + '" referrerpolicy="no-referrer">' : '<div class="ed-photo-fallback">Procedural Editorial Plate</div>') +
              '</div>' +
              '<h3 class="ed-photo-card__title">' + esc(sl.label) + '</h3>' +
              '<div class="ed-photo-btns">' +
                '<label class="ed-btn-sm ed-upload-lbl">Upload Photo<input type="file" accept="image/*" data-upload-key="' + esc(sl.key) + '" hidden></label>' +
                '<button type="button" class="ed-btn-sm" data-reset-photo="' + esc(sl.key) + '">Restore Default</button>' +
              '</div>' +
              '<div class="ed-url-row">' +
                '<input type="url" placeholder="Or paste https:// image URL" value="' + esc(url && url.indexOf('data:') !== 0 ? url : '') + '" data-url-input="' + esc(sl.key) + '">' +
                '<button type="button" class="ed-btn-sm" data-url-apply="' + esc(sl.key) + '">Apply</button>' +
              '</div>' +
              '<label class="ed-field"><span>Caption / Alt Text</span><input data-alt-key="' + esc(sl.key) + '" value="' + esc(alt) + '"></label>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function renderAboutTab() {
    var s = ui.draftData.studio;
    var pillars = ui.draftData.pillars || [];
    var ledger = ui.draftData.ledger || [];
    var archive = ui.draftData.archive || [];

    return '' +
      '<div class="ed-section">' +
        '<h2 class="ed-h2">About Page Copy</h2>' +
        '<label class="ed-field"><span>Main Bio Statement</span><textarea rows="3" data-bind="studio.aboutBio">' + esc(s.aboutBio) + '</textarea></label>' +
        '<label class="ed-field"><span>Founder Subtitle / Credit Line</span><input data-bind="studio.aboutCredit" value="' + esc(s.aboutCredit) + '"></label>' +
        '<label class="ed-field"><span>Studio Desk Photo Caption</span><input data-bind="studio.deskCaption" value="' + esc(s.deskCaption) + '"></label>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Four Organic Principles</h2>' +
        '<div class="ed-grid2">' +
          pillars.map(function (pl, i) {
            return '<div class="ed-card-mini">' +
              '<div class="lbl">Principle ' + esc(pl.n) + '</div>' +
              '<label class="ed-field"><span>Title</span><input data-pillar-t="' + i + '" value="' + esc(pl.title) + '"></label>' +
              '<label class="ed-field"><span>Body</span><textarea rows="2" data-pillar-b="' + i + '">' + esc(pl.body) + '</textarea></label>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<div class="ed-section__bar"><h2 class="ed-h2">Milestones Ledger</h2><button type="button" class="ed-btn-sm" id="addLedgerBtn">+ Add Milestone</button></div>' +
        '<div class="ed-stack">' +
          ledger.map(function (l, i) {
            return '<div class="ed-row-3">' +
              '<input class="tnum" data-led-y="' + i + '" value="' + esc(l.year) + '" placeholder="Year">' +
              '<input data-led-e="' + i + '" value="' + esc(l.event) + '" placeholder="Milestone">' +
              '<input data-led-p="' + i + '" value="' + esc(l.place) + '" placeholder="Focus">' +
              '<button type="button" class="ed-link-danger" data-del-led="' + i + '">×</button>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Selected Brands List</h2>' +
        '<label class="ed-field"><span>Brand Names (comma-separated)</span><textarea rows="2" data-clients="1">' + esc((ui.draftData.clients || []).join(', ')) + '</textarea></label>' +
      '</div>' +

      '<div class="ed-section">' +
        '<div class="ed-section__bar"><h2 class="ed-h2">Archived Retainers (Work Ledger)</h2><button type="button" class="ed-btn-sm" id="addArchBtn">+ Add Retainer</button></div>' +
        '<div class="ed-stack">' +
          archive.map(function (a, i) {
            return '<div class="ed-row-4">' +
              '<input data-arch-t="' + i + '" value="' + esc(a.title) + '" placeholder="Brand">' +
              '<input data-arch-s="' + i + '" value="' + esc(a.sector) + '" placeholder="Category">' +
              '<input data-arch-c="' + i + '" value="' + esc(a.city) + '" placeholder="IG / FB">' +
              '<input class="tnum" type="number" data-arch-y="' + i + '" value="' + esc(a.year) + '" placeholder="Year">' +
              '<button type="button" class="ed-link-danger" data-del-arch="' + i + '">×</button>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function renderSettingsTab() {
    var faq = ui.draftData.faq || [];
    var L = ui.draftData.letter || { needs: [], starts: [], budgets: { USD: [], EUR: [], GBP: [] } };

    return '' +
      '<div class="ed-section">' +
        '<div class="ed-section__bar"><h2 class="ed-h2">Contact FAQ</h2><button type="button" class="ed-btn-sm" id="addFaqBtn">+ Add FAQ</button></div>' +
        '<div class="ed-stack">' +
          faq.map(function (f, i) {
            return '<div class="ed-card-mini">' +
              '<div class="ed-card-mini__top"><span class="lbl">FAQ 0' + (i + 1) + '</span>' +
              (faq.length > 1 ? '<button type="button" class="ed-link-danger" data-del-faq="' + i + '">Remove</button>' : '') + '</div>' +
              '<label class="ed-field"><span>Question</span><input data-faq-q="' + i + '" value="' + esc(f.q) + '"></label>' +
              '<label class="ed-field"><span>Answer</span><textarea rows="3" data-faq-a="' + i + '">' + esc(f.a) + '</textarea></label>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Retainer Inquiry Rolling Options</h2>' +
        '<div class="ed-grid2">' +
          '<label class="ed-field"><span>Organic Services (one per line)</span><textarea rows="5" data-letter-list="needs">' + esc((L.needs || []).join('\n')) + '</textarea></label>' +
          '<label class="ed-field"><span>Start Windows (one per line)</span><textarea rows="5" data-letter-list="starts">' + esc((L.starts || []).join('\n')) + '</textarea></label>' +
        '</div>' +
        '<div class="ed-grid3">' +
          '<label class="ed-field"><span>USD Budgets (one per line)</span><textarea rows="4" data-letter-cur="USD">' + esc(((L.budgets && L.budgets.USD) || []).join('\n')) + '</textarea></label>' +
          '<label class="ed-field"><span>EUR Budgets (one per line)</span><textarea rows="4" data-letter-cur="EUR">' + esc(((L.budgets && L.budgets.EUR) || []).join('\n')) + '</textarea></label>' +
          '<label class="ed-field"><span>GBP Budgets (one per line)</span><textarea rows="4" data-letter-cur="GBP">' + esc(((L.budgets && L.budgets.GBP) || []).join('\n')) + '</textarea></label>' +
        '</div>' +
      '</div>' +

      '<div class="ed-section">' +
        '<h2 class="ed-h2">Backup, Security &amp; Reset</h2>' +
        '<div class="ed-grid2">' +
          '<div class="ed-card-mini">' +
            '<div class="lbl">Portable JSON Backup</div>' +
            '<p class="t-meta muted">Export all edited texts and uploaded photos into one file, or import a backup on another device. Storage: <span class="tnum">' + esc(storageUsageLabel()) + '</span>.</p>' +
            '<div class="ed-photo-btns" style="margin-top:12px">' +
              '<button type="button" class="ed-btn-sm" id="exportJsonBtn2">Export JSON Backup</button>' +
              '<label class="ed-btn-sm ed-upload-lbl">Import JSON Backup<input type="file" accept="application/json,.json" id="importJsonInput2" hidden></label>' +
            '</div>' +
          '</div>' +
          '<div class="ed-card-mini">' +
            '<div class="lbl">Change Owner PIN</div>' +
            '<form id="changePinForm" class="ed-pin-inline" novalidate>' +
              '<input type="password" inputmode="numeric" pattern="[0-9]*" minlength="4" maxlength="8" name="newPin" placeholder="New 4–8 digit PIN">' +
              '<button type="submit" class="ed-btn-sm">Update PIN</button>' +
            '</form>' +
            '<div class="ed-gate__err" id="changePinMsg"></div>' +
          '</div>' +
        '</div>' +
        '<div class="ed-danger-box">' +
          '<div><div class="lbl">Factory Reset</div><p class="t-meta muted">Restore every text, campaign, format, and photo back to the original template defaults.</p></div>' +
          '<div class="ed-bar-actions">' +
            (ui.confirmReset
              ? '<button type="button" class="ed-btn-sm ed-btn-danger" id="confirmResetBtn">Yes, Reset Everything</button><button type="button" class="ed-btn-sm" id="cancelResetBtn">Cancel</button>'
              : '<button type="button" class="ed-btn-sm" id="resetAllBtn">Reset to Defaults</button>') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- Studio Shell & Event Wiring ---------------- */
  function renderStudio(host, helpers) {
    if (!ui.draftData) initDraft();
    var tabs = [
      { id: 'profile', label: 'Profile & Hero' },
      { id: 'campaigns', label: 'Campaigns' },
      { id: 'formats', label: 'Formats & Reels' },
      { id: 'photos', label: 'Photos' },
      { id: 'about', label: 'About & Archive' },
      { id: 'settings', label: 'FAQ & Backup' }
    ];

    var bodyHtml = '';
    if (ui.tab === 'profile') bodyHtml = renderProfileTab();
    else if (ui.tab === 'campaigns') bodyHtml = renderCampaignsTab();
    else if (ui.tab === 'formats') bodyHtml = renderFormatsTab();
    else if (ui.tab === 'photos') bodyHtml = renderPhotosTab();
    else if (ui.tab === 'about') bodyHtml = renderAboutTab();
    else bodyHtml = renderSettingsTab();

    host.innerHTML =
      '<section class="ed-shell wrap">' +
        '<div class="ed-top">' +
          '<div class="ed-top__left">' +
            '<div class="lbl">Private Owner Studio · Browser-Local CMS</div>' +
            '<h1 class="t-d" style="margin-top:6px">Customize ' + esc(ui.draftData.studio.name || 'Aiman') + '’s Portfolio</h1>' +
          '</div>' +
          '<div class="ed-top__right">' +
            '<span class="ed-status' + (ui.dirty ? ' is-dirty' : '') + '" id="edStatus">' + (ui.dirty ? 'Unsaved changes' : 'All changes saved') + '</span>' +
            '<button type="button" class="btn-signal" id="edSaveBtn">Save Changes</button>' +
            '<a class="ed-btn-sm" href="#home">View Live Site →</a>' +
            '<button type="button" class="ed-btn-sm" id="edExportBtn">Export JSON</button>' +
            '<label class="ed-btn-sm ed-upload-lbl">Import JSON<input type="file" accept="application/json,.json" id="edImportInput" hidden></label>' +
            '<button type="button" class="ed-btn-sm" id="edLockBtn">Lock</button>' +
          '</div>' +
        '</div>' +
        '<div class="ed-tabs" role="tablist" aria-label="Editor sections">' +
          tabs.map(function (t) {
            var on = ui.tab === t.id;
            return '<button type="button" role="tab" aria-selected="' + on + '" class="ed-tab' + (on ? ' is-on' : '') + '" data-ed-tab="' + t.id + '">' + esc(t.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="ed-body" id="edBody">' + bodyHtml + '</div>' +
      '</section>';

    bindStudioEvents(host, helpers);
  }

  function exportBackup(helpers) {
    var payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      data: ui.draftData,
      media: ui.draftMedia
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'aiman-portfolio-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    helpers.toast('Backup downloaded (aiman-portfolio-backup.json)');
  }

  function importBackupFile(file, host, helpers) {
    if (!file) return;
    var reader = new FileReader();
    reader.onerror = function () { helpers.toast('Could not read JSON file'); };
    reader.onload = function (ev) {
      try {
        var parsed = JSON.parse(ev.target.result);
        if (!parsed || typeof parsed !== 'object' || !parsed.data || !parsed.data.studio || !Array.isArray(parsed.data.projects)) {
          helpers.toast('Invalid portfolio backup file');
          return;
        }
        /* Sanitize any image URLs inside media map */
        var cleanMedia = {};
        if (parsed.media && typeof parsed.media === 'object') {
          Object.keys(parsed.media).forEach(function (k) {
            var item = parsed.media[k];
            if (!item || typeof item !== 'object') return;
            var rec = {};
            if (item.imageUrl === null) rec.imageUrl = null;
            else if (typeof item.imageUrl === 'string' && isSafeImageUrl(item.imageUrl)) rec.imageUrl = item.imageUrl.trim();
            if (typeof item.alt === 'string') rec.alt = item.alt;
            if (Object.keys(rec).length) cleanMedia[k] = rec;
          });
        }
        var res = saveAll(parsed.data, cleanMedia);
        if (!res.ok) {
          helpers.toast(res.error);
          return;
        }
        initDraft();
        helpers.toast('Portfolio backup restored & saved');
        renderStudio(host, helpers);
      } catch (err) {
        helpers.toast('Could not parse JSON backup file');
      }
    };
    reader.readAsText(file);
  }

  function bindStudioEvents(host, helpers) {
    var body = host.querySelector('#edBody');

    /* Top bar controls */
    host.querySelector('#edSaveBtn').addEventListener('click', function () {
      var res = saveAll(ui.draftData, ui.draftMedia);
      if (!res.ok) {
        helpers.toast(res.error);
        return;
      }
      ui.dirty = false;
      var status = host.querySelector('#edStatus');
      if (status) { status.textContent = 'All changes saved'; status.classList.remove('is-dirty'); }
      helpers.toast('Changes saved to your live portfolio');
    });

    host.querySelector('#edExportBtn').addEventListener('click', function () { exportBackup(helpers); });
    host.querySelector('#edImportInput').addEventListener('change', function (e) {
      importBackupFile(e.target.files && e.target.files[0], host, helpers);
      e.target.value = '';
    });
    host.querySelector('#edLockBtn').addEventListener('click', function () {
      setUnlocked(false);
      helpers.toast('Owner Studio locked');
      renderPinGate(host, helpers);
    });

    /* Tabs */
    host.querySelectorAll('[data-ed-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        ui.tab = b.getAttribute('data-ed-tab');
        ui.confirmDeleteCamp = false;
        ui.confirmDeleteFmt = false;
        ui.confirmReset = false;
        renderStudio(host, helpers);
      });
    });

    /* Generic photo upload / URL / reset / alt handlers (shared across Campaigns, Formats, Photos) */
    body.querySelectorAll('[data-upload-key]').forEach(function (inp) {
      inp.addEventListener('change', function (e) {
        var key = inp.getAttribute('data-upload-key');
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        helpers.toast('Compressing photo...');
        compressImageFile(file, 1400, 0.84).then(function (out) {
          if (!ui.draftMedia[key]) ui.draftMedia[key] = {};
          ui.draftMedia[key].imageUrl = out.dataUrl;
          markDirty(host);
          helpers.toast('Photo ready — click Save Changes to publish');
          renderStudio(host, helpers);
        }).catch(function (err) {
          helpers.toast(err.message || 'Could not load image');
        });
        e.target.value = '';
      });
    });

    body.querySelectorAll('[data-url-apply]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-url-apply');
        var inp = body.querySelector('[data-url-input="' + key + '"]');
        var url = inp ? inp.value.trim() : '';
        if (!url) {
          helpers.toast('Paste an image URL starting with https://');
          return;
        }
        if (!isSafeImageUrl(url)) {
          helpers.toast('URL must start with https://, http://, or src/assets/');
          return;
        }
        if (!ui.draftMedia[key]) ui.draftMedia[key] = {};
        ui.draftMedia[key].imageUrl = url;
        markDirty(host);
        helpers.toast('Photo URL applied — click Save Changes');
        renderStudio(host, helpers);
      });
    });

    body.querySelectorAll('[data-reset-photo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-reset-photo');
        if (ui.draftMedia[key]) {
          delete ui.draftMedia[key].imageUrl;
          if (!Object.keys(ui.draftMedia[key]).length) delete ui.draftMedia[key];
        }
        markDirty(host);
        helpers.toast('Restored default visual — click Save Changes');
        renderStudio(host, helpers);
      });
    });

    body.querySelectorAll('[data-alt-key]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var key = inp.getAttribute('data-alt-key');
        if (!ui.draftMedia[key]) ui.draftMedia[key] = {};
        ui.draftMedia[key].alt = inp.value;
        markDirty(host);
      });
    });

    /* Simple nested studio bindings */
    body.querySelectorAll('[data-bind]').forEach(function (el) {
      el.addEventListener('input', function () {
        var path = el.getAttribute('data-bind').split('.');
        var obj = ui.draftData;
        for (var i = 0; i < path.length - 1; i++) obj = obj[path[i]];
        obj[path[path.length - 1]] = el.value;
        markDirty(host);
      });
    });

    /* Profile tab handlers */
    if (ui.tab === 'profile') {
      body.querySelectorAll('[data-metric-n]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.heroMetrics[+el.getAttribute('data-metric-n')].n = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-metric-k]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.heroMetrics[+el.getAttribute('data-metric-k')].k = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-cur-k]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.currently[+el.getAttribute('data-cur-k')].k = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-cur-v]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.currently[+el.getAttribute('data-cur-v')].v = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-svc-label]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.services[+el.getAttribute('data-svc-label')].label = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-svc-items]').forEach(function (el) {
        el.addEventListener('input', function () {
          ui.draftData.services[+el.getAttribute('data-svc-items')].items = el.value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
          markDirty(host);
        });
      });
      var addSvc = body.querySelector('#addServiceBtn');
      if (addSvc) addSvc.addEventListener('click', function () {
        ui.draftData.services.push({ id: 'svc-' + Date.now(), label: 'New Organic Service', items: ['Deliverable one', 'Deliverable two'] });
        markDirty(host);
        renderStudio(host, helpers);
      });
      body.querySelectorAll('[data-del-svc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.draftData.services.splice(+btn.getAttribute('data-del-svc'), 1);
          markDirty(host);
          renderStudio(host, helpers);
        });
      });
    }

    /* Campaigns tab handlers */
    if (ui.tab === 'campaigns') {
      body.querySelectorAll('[data-pick-camp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.campaignIdx = +btn.getAttribute('data-pick-camp');
          ui.confirmDeleteCamp = false;
          renderStudio(host, helpers);
        });
      });
      var addCamp = body.querySelector('#addCampBtn');
      if (addCamp) addCamp.addEventListener('click', function () {
        var uid = Date.now().toString(36);
        var slug = 'new-campaign-' + uid;
        var base = clone(DEFAULT_DATA.projects[0]);
        base.slug = slug;
        base.title = 'New Brand Campaign';
        base.client = 'Brand Name — Category';
        base.year = new Date().getFullYear();
        base.kpiTag = '+120% organic reach · $0 ad spend';
        base.lede = 'Short editorial headline describing your organic Instagram & Facebook work.';
        base.plates = [slug + '-hero', slug + '-p2', slug + '-p3', slug + '-p4', slug + '-p5', slug + '-p6', slug + '-p7'];
        ui.draftData.projects.unshift(base);
        ui.campaignIdx = 0;
        ensurePlateExists(base.plates[0], { kind: 'grid3x3', ratio: 3 / 4, title: base.title, subtitle: base.sector + ' · ' + base.city });
        markDirty(host);
        helpers.toast('New campaign added — edit details & click Save Changes');
        renderStudio(host, helpers);
      });
      var delCamp = body.querySelector('#delCampBtn');
      if (delCamp) delCamp.addEventListener('click', function () { ui.confirmDeleteCamp = true; renderStudio(host, helpers); });
      var cancelDelCamp = body.querySelector('#cancelDelCampBtn');
      if (cancelDelCamp) cancelDelCamp.addEventListener('click', function () { ui.confirmDeleteCamp = false; renderStudio(host, helpers); });
      var confirmDelCamp = body.querySelector('#confirmDelCampBtn');
      if (confirmDelCamp) confirmDelCamp.addEventListener('click', function () {
        ui.draftData.projects.splice(ui.campaignIdx, 1);
        ui.campaignIdx = Math.max(0, ui.campaignIdx - 1);
        ui.confirmDeleteCamp = false;
        markDirty(host);
        helpers.toast('Campaign deleted — click Save Changes');
        renderStudio(host, helpers);
      });

      var camp = ui.draftData.projects[ui.campaignIdx];
      if (camp) {
        body.querySelectorAll('[data-camp]').forEach(function (el) {
          el.addEventListener('input', function () {
            var field = el.getAttribute('data-camp');
            camp[field] = field === 'year' ? (parseInt(el.value, 10) || 2025) : el.value;
            if (field === 'title') {
              var activeBtn = body.querySelector('.ed-list__item.is-on .ed-list__t');
              if (activeBtn) activeBtn.textContent = camp.title;
            }
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-disc]').forEach(function (cb) {
          cb.addEventListener('change', function () {
            var id = cb.getAttribute('data-camp-disc');
            var list = camp.disc || [];
            if (cb.checked && list.indexOf(id) < 0) list.push(id);
            else if (!cb.checked) list = list.filter(function (x) { return x !== id; });
            if (!list.length) list = ['strategy'];
            camp.disc = list;
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-meta]').forEach(function (el) {
          el.addEventListener('input', function () {
            if (!camp.meta) camp.meta = {};
            camp.meta[el.getAttribute('data-camp-meta')] = el.value;
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-sec]').forEach(function (el) {
          el.addEventListener('input', function () {
            var si = +el.getAttribute('data-camp-sec');
            var labels = ['Brief', 'Approach', 'System'];
            if (!camp.sections) camp.sections = [];
            while (camp.sections.length <= si) camp.sections.push({ label: labels[camp.sections.length] || 'Note', body: [''] });
            camp.sections[si].body = el.value.split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
            if (!camp.sections[si].body.length) camp.sections[si].body = [''];
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-quote]').forEach(function (el) {
          el.addEventListener('input', function () {
            if (!camp.quote) camp.quote = { text: '', by: '' };
            camp.quote[el.getAttribute('data-camp-quote')] = el.value;
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-spec]').forEach(function (el) {
          el.addEventListener('input', function () {
            if (!camp.specimen) camp.specimen = { name: camp.title, glyph: '', set: '', sample: '' };
            camp.specimen[el.getAttribute('data-camp-spec')] = el.value;
            markDirty(host);
          });
        });
        body.querySelectorAll('[data-camp-out-n]').forEach(function (el) {
          el.addEventListener('input', function () { camp.outcomes[+el.getAttribute('data-camp-out-n')].n = el.value; markDirty(host); });
        });
        body.querySelectorAll('[data-camp-out-l]').forEach(function (el) {
          el.addEventListener('input', function () { camp.outcomes[+el.getAttribute('data-camp-out-l')].label = el.value; markDirty(host); });
        });
        body.querySelectorAll('[data-camp-sw-n]').forEach(function (el) {
          el.addEventListener('input', function () { camp.swatches[+el.getAttribute('data-camp-sw-n')].name = el.value; markDirty(host); });
        });
        body.querySelectorAll('[data-camp-sw-h]').forEach(function (el) {
          el.addEventListener('input', function () {
            var si = +el.getAttribute('data-camp-sw-h');
            camp.swatches[si].hex = el.value;
            var dot = el.parentNode && el.parentNode.querySelector('.ed-swatch-dot');
            if (dot && /^#[0-9a-fA-F]{3,6}$/.test(el.value.trim())) dot.style.background = el.value.trim();
            markDirty(host);
          });
        });
        var crEl = body.querySelector('[data-camp-credits]');
        if (crEl) crEl.addEventListener('input', function () {
          camp.credits = crEl.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          markDirty(host);
        });
      }
    }

    /* Formats tab handlers */
    if (ui.tab === 'formats') {
      body.querySelectorAll('[data-pick-fmt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.formatIdx = +btn.getAttribute('data-pick-fmt');
          ui.confirmDeleteFmt = false;
          renderStudio(host, helpers);
        });
      });
      var addFmt = body.querySelector('#addFmtBtn');
      if (addFmt) addFmt.addEventListener('click', function () {
        var n = ui.draftData.formats.length + 1;
        var uid = 'fmt-custom-' + Date.now().toString(36);
        ui.draftData.formats.push({
          id: uid,
          code: 'FM-0' + n,
          category: 'Reels',
          platform: 'Instagram Reels',
          ratio: '9:16',
          isReel: true,
          title: 'New Organic Format',
          kpi: 'High organic retention',
          cadence: '2× per week',
          duration: '10–15 seconds',
          plate: uid,
          caseSlug: (ui.draftData.projects[0] && ui.draftData.projects[0].slug) || '',
          summary: 'Describe how this format attracts and converts your fashion, beauty, or lifestyle audience.',
          detail: 'Explain the creative rhythm, visual style, and organic engagement trigger behind this format.',
          beats: ['00–02s: Visual hook', '02–08s: Product or story proof', 'Final beat: Save or DM prompt']
        });
        ui.formatIdx = ui.draftData.formats.length - 1;
        ensurePlateExists(uid, { kind: 'reel', ratio: 9 / 13, title: 'New Organic Format', subtitle: 'Instagram Reels' });
        markDirty(host);
        helpers.toast('New format added — click Save Changes');
        renderStudio(host, helpers);
      });
      var delFmt = body.querySelector('#delFmtBtn');
      if (delFmt) delFmt.addEventListener('click', function () { ui.confirmDeleteFmt = true; renderStudio(host, helpers); });
      var cancelDelFmt = body.querySelector('#cancelDelFmtBtn');
      if (cancelDelFmt) cancelDelFmt.addEventListener('click', function () { ui.confirmDeleteFmt = false; renderStudio(host, helpers); });
      var confirmDelFmt = body.querySelector('#confirmDelFmtBtn');
      if (confirmDelFmt) confirmDelFmt.addEventListener('click', function () {
        ui.draftData.formats.splice(ui.formatIdx, 1);
        ui.formatIdx = Math.max(0, ui.formatIdx - 1);
        ui.confirmDeleteFmt = false;
        markDirty(host);
        helpers.toast('Format deleted — click Save Changes');
        renderStudio(host, helpers);
      });

      var fmt = ui.draftData.formats[ui.formatIdx];
      if (fmt) {
        body.querySelectorAll('[data-fmt]').forEach(function (el) {
          var evName = el.tagName === 'SELECT' ? 'change' : 'input';
          el.addEventListener(evName, function () {
            var k = el.getAttribute('data-fmt');
            fmt[k] = el.value;
            if (k === 'title') {
              var activeBtn = body.querySelector('.ed-list__item.is-on .ed-list__t');
              if (activeBtn) activeBtn.textContent = fmt.title;
            }
            markDirty(host);
          });
        });
        var reelCb = body.querySelector('[data-fmt-reel]');
        if (reelCb) reelCb.addEventListener('change', function () { fmt.isReel = reelCb.checked; markDirty(host); });
        var beatsEl = body.querySelector('[data-fmt-beats]');
        if (beatsEl) beatsEl.addEventListener('input', function () {
          fmt.beats = beatsEl.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          markDirty(host);
        });
      }
    }

    /* About & Archive handlers */
    if (ui.tab === 'about') {
      body.querySelectorAll('[data-pillar-t]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.pillars[+el.getAttribute('data-pillar-t')].title = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-pillar-b]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.pillars[+el.getAttribute('data-pillar-b')].body = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-led-y]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.ledger[+el.getAttribute('data-led-y')].year = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-led-e]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.ledger[+el.getAttribute('data-led-e')].event = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-led-p]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.ledger[+el.getAttribute('data-led-p')].place = el.value; markDirty(host); });
      });
      var addLed = body.querySelector('#addLedgerBtn');
      if (addLed) addLed.addEventListener('click', function () {
        ui.draftData.ledger.unshift({ year: String(new Date().getFullYear()), event: 'New portfolio milestone', place: 'IG & FB' });
        markDirty(host);
        renderStudio(host, helpers);
      });
      body.querySelectorAll('[data-del-led]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.draftData.ledger.splice(+btn.getAttribute('data-del-led'), 1);
          markDirty(host);
          renderStudio(host, helpers);
        });
      });
      var clEl = body.querySelector('[data-clients]');
      if (clEl) clEl.addEventListener('input', function () {
        ui.draftData.clients = clEl.value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
        markDirty(host);
      });
      body.querySelectorAll('[data-arch-t]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.archive[+el.getAttribute('data-arch-t')].title = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-arch-s]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.archive[+el.getAttribute('data-arch-s')].sector = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-arch-c]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.archive[+el.getAttribute('data-arch-c')].city = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-arch-y]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.archive[+el.getAttribute('data-arch-y')].year = parseInt(el.value, 10) || 2024; markDirty(host); });
      });
      var addArch = body.querySelector('#addArchBtn');
      if (addArch) addArch.addEventListener('click', function () {
        ui.draftData.archive.unshift({ title: 'New Archive Brand', disc: ['content'], sector: 'Lifestyle', city: 'IG & FB', year: new Date().getFullYear(), motif: 'field', hue: '#5C4960' });
        markDirty(host);
        renderStudio(host, helpers);
      });
      body.querySelectorAll('[data-del-arch]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.draftData.archive.splice(+btn.getAttribute('data-del-arch'), 1);
          markDirty(host);
          renderStudio(host, helpers);
        });
      });
    }

    /* Settings, FAQ, Backup & Security handlers */
    if (ui.tab === 'settings') {
      body.querySelectorAll('[data-faq-q]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.faq[+el.getAttribute('data-faq-q')].q = el.value; markDirty(host); });
      });
      body.querySelectorAll('[data-faq-a]').forEach(function (el) {
        el.addEventListener('input', function () { ui.draftData.faq[+el.getAttribute('data-faq-a')].a = el.value; markDirty(host); });
      });
      var addFaq = body.querySelector('#addFaqBtn');
      if (addFaq) addFaq.addEventListener('click', function () {
        ui.draftData.faq.push({ q: 'New question?', a: 'Write a clear answer for prospective clients.' });
        markDirty(host);
        renderStudio(host, helpers);
      });
      body.querySelectorAll('[data-del-faq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ui.draftData.faq.splice(+btn.getAttribute('data-del-faq'), 1);
          markDirty(host);
          renderStudio(host, helpers);
        });
      });
      body.querySelectorAll('[data-letter-list]').forEach(function (el) {
        el.addEventListener('input', function () {
          var key = el.getAttribute('data-letter-list');
          ui.draftData.letter[key] = el.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          markDirty(host);
        });
      });
      body.querySelectorAll('[data-letter-cur]').forEach(function (el) {
        el.addEventListener('input', function () {
          var cur = el.getAttribute('data-letter-cur');
          ui.draftData.letter.budgets[cur] = el.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          markDirty(host);
        });
      });

      var exp2 = body.querySelector('#exportJsonBtn2');
      if (exp2) exp2.addEventListener('click', function () { exportBackup(helpers); });
      var imp2 = body.querySelector('#importJsonInput2');
      if (imp2) imp2.addEventListener('change', function (e) {
        importBackupFile(e.target.files && e.target.files[0], host, helpers);
        e.target.value = '';
      });

      var pinForm = body.querySelector('#changePinForm');
      if (pinForm) {
        pinForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var msg = body.querySelector('#changePinMsg');
          var val = (pinForm.elements.namedItem('newPin').value || '').trim();
          if (!/^\d{4,8}$/.test(val)) {
            msg.textContent = 'Enter 4 to 8 digits.';
            return;
          }
          hashPin(val).then(function (digest) {
            try { localStorage.setItem(PIN_KEY, digest); } catch (err) {}
            pinForm.reset();
            msg.textContent = '';
            helpers.toast('Owner PIN updated');
          });
        });
      }

      var resetBtn = body.querySelector('#resetAllBtn');
      if (resetBtn) resetBtn.addEventListener('click', function () { ui.confirmReset = true; renderStudio(host, helpers); });
      var cancelReset = body.querySelector('#cancelResetBtn');
      if (cancelReset) cancelReset.addEventListener('click', function () { ui.confirmReset = false; renderStudio(host, helpers); });
      var confirmReset = body.querySelector('#confirmResetBtn');
      if (confirmReset) confirmReset.addEventListener('click', function () {
        resetAll();
        initDraft();
        helpers.toast('Portfolio restored to original defaults');
        renderStudio(host, helpers);
      });
    }
  }

  function render(host, helpers) {
    if (!isUnlocked()) {
      renderPinGate(host, helpers);
      return;
    }
    initDraft();
    renderStudio(host, helpers);
  }

  window.AIMAN_STORE = {
    loadSaved: loadSaved,
    saveAll: saveAll,
    resetAll: resetAll,
    syncChrome: syncChrome,
    ensurePlateExists: ensurePlateExists
  };
  window.AIMAN_EDITOR = {
    render: render
  };
})();
