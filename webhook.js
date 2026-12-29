/* AIMAN — Activepieces Webhook Lead Capture for #letterForm */
(function () {
  'use strict';
  var WEBHOOK_URL = 'https://cloud.activepieces.com/api/v1/webhooks/XUkbThNMZA59tWDMa2kYP';

  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(t._apToastT);
    t._apToastT = setTimeout(function () {
      t.classList.remove('is-on');
    }, 2600);
  }

  function chipText(form, name) {
    var el = form.querySelector('[data-chip="' + name + '"] .chip__v');
    return el ? el.textContent.trim() : '';
  }

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id !== 'letterForm') return;

    setTimeout(function () {
      var sec = document.getElementById('letter');
      if (!sec || !sec.classList.contains('is-filed')) return;
      var hpEl = form.elements.namedItem('website');
      if (hpEl && hpEl.value && hpEl.value.trim()) return;

      var nameEl = form.elements.namedItem('name');
      var orgEl = form.elements.namedItem('org');
      var emailEl = form.elements.namedItem('email');
      var curEl = form.querySelector('[data-cur].is-on');
      var metaSpans = document.querySelectorAll('#letterDone .filed__no span');
      var briefEl = document.querySelector('#letterDone .filed__q');

      var briefNo = metaSpans[0] ? metaSpans[0].textContent.replace(/^Brief No\.\s*/i, '').trim() : '';
      var date = metaSpans[1] ? metaSpans[1].textContent.trim() : new Date().toISOString().slice(0, 10);
      var currency = curEl ? curEl.getAttribute('data-cur') : 'USD';
      var budgetVal = chipText(form, 'budget');

      var payload = {
        date: date,
        briefNo: briefNo,
        name: nameEl ? nameEl.value.trim() : '',
        org: (orgEl && orgEl.value.trim()) ? orgEl.value.trim() : 'Not specified',
        email: emailEl ? emailEl.value.trim() : '',
        need: chipText(form, 'need'),
        start: chipText(form, 'start'),
        budget: budgetVal ? (budgetVal + ' (' + currency + ')') : currency,
        brief: briefEl ? briefEl.innerText.trim() : ''
      };

      fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          showToast('Brief sent to Aiman');
        })
        .catch(function () {
          showToast('Brief ready — copy or email directly if needed');
        });
    }, 0);
  });
})();
