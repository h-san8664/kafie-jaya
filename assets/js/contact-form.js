/**
 * Contact form: sends through Web3Forms (https://web3forms.com), so it works on
 * static hosting without PHP. If sending fails, or no access key is set yet, the
 * visitor can send the same message through WhatsApp instead.
 */
(function () {
  "use strict";

  const form = document.querySelector('#contact-form');
  if (!form) return;

  const loading = form.querySelector('.loading');
  const errorBox = form.querySelector('.error-message');
  const sentBox = form.querySelector('.sent-message');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    loading.classList.add('d-block');
    errorBox.classList.remove('d-block');
    sentBox.classList.remove('d-block');
    button.disabled = true;

    const data = Object.fromEntries(new FormData(form));

    try {
      if (!data.access_key) throw new Error('Web3Forms access key is not set');

      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || (result.body && result.body.message) || 'HTTP ' + response.status);
      }
      sentBox.classList.add('d-block');
      form.reset();
    } catch (error) {
      console.error('Contact form:', error);
      showWhatsAppFallback(data);
    } finally {
      loading.classList.remove('d-block');
      button.disabled = false;
    }
  });

  function showWhatsAppFallback(data) {
    const text = data.subject + '\n\n' + data.message + '\n\n' + data.name + ' (' + data.email + ')';
    const link = document.createElement('a');
    link.href = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(text);
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Send it through WhatsApp';
    link.style.color = 'inherit';
    link.style.textDecoration = 'underline';
    errorBox.replaceChildren('Your message could not be sent by email. ', link);
    errorBox.classList.add('d-block');
  }
})();
