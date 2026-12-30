/* AIMAN — Activepieces Webhook Lead Capture for #contactForm */
(function () {
  'use strict';
  var WEBHOOK_URL = 'https://cloud.activepieces.com/api/v1/webhooks/XUkbThNMZA59tWDMa2kYP';
  var FALLBACK_EMAIL = 'aimansmmanager@gmail.com';

  function setStatus(el, html, isError) {
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('is-show');
    el.classList.toggle('is-error', Boolean(isError));
  }

  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(t._apToastT);
    t._apToastT = setTimeout(function () {
      t.classList.remove('is-on');
    }, 3000);
  }

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id !== 'contactForm') return;
    e.preventDefault();

    var statusEl = document.getElementById('formStatus');
    var submitBtn = form.querySelector('button[type="submit"]');

    // Honeypot check — silently ignore bot submissions
    var hpEl = form.elements.namedItem('website');
    if (hpEl && hpEl.value && hpEl.value.trim()) {
      return;
    }

    var nameEl = form.elements.namedItem('name');
    var emailEl = form.elements.namedItem('email');
    var msgEl = form.elements.namedItem('message');

    var name = nameEl ? nameEl.value.trim() : '';
    var email = emailEl ? emailEl.value.trim() : '';
    var message = msgEl ? msgEl.value.trim() : '';

    if (!name || !email || !message) {
      setStatus(statusEl, 'Please fill in your name, email, and message before sending.', true);
      return;
    }

    var payload = {
      date: new Date().toISOString().slice(0, 10),
      source: 'aimansocial.github.io/portfolio',
      name: name,
      email: email,
      message: message
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) {
      statusEl.classList.remove('is-show', 'is-error');
      statusEl.textContent = '';
    }

    fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        setStatus(
          statusEl,
          'Message sent — thank you, ' + name.replace(/[<>&"]/g, '') + '. I will reply to your email within 24 hours.',
          false
        );
        showToast('Message sent to Aiman');
      })
      .catch(function () {
        setStatus(
          statusEl,
          'The form could not send right now. Please email me directly at <a href="mailto:' +
            FALLBACK_EMAIL +
            '">' +
            FALLBACK_EMAIL +
            '</a>.',
          true
        );
        showToast('Could not send — please use email directly');
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send message';
        }
      });
  });
})();
