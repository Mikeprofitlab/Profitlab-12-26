'use strict';

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const nav = document.querySelector('nav');

function showMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.addEventListener('click', () => {
  const open = !links.classList.contains('open');
  showMenu(open);
  if (open) links.querySelector('a').focus({ preventScroll: true });
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false);
    menu.focus({ preventScroll: true });
  }
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) showMenu(false);
});
window.matchMedia('(min-width:821px)').addEventListener('change', () => showMenu(false));

document.querySelector('#year').textContent = new Date().getFullYear();

// Preserve incoming links from the previous site.
function followOldLink() {
  if (location.hash === '#approach') document.querySelector('#start').scrollIntoView();
  if (location.hash === '#top') window.scrollTo(0, 0);
}
window.addEventListener('hashchange', followOldLink);
followOldLink();

// A visitor can always use the email link, even when the form is unavailable.
const formKey = (window.profitLabFormKey || '').trim();
if (formKey) {
  const form = document.querySelector('#inquiry');
  const button = form.querySelector('button');
  const status = document.querySelector('#status');
  form.hidden = false;
  document.querySelector('#email-instructions').hidden = true;
  document.querySelector('#email-button').hidden = true;
  document.querySelector('#form-intro').hidden = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || form.elements.botcheck.checked) return;
    button.disabled = true;
    status.textContent = 'Sending your request…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const data = new FormData(form);
      data.set('access_key', formKey);
      data.set('subject', 'Profit Lab website call request');
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission unconfirmed');
      form.reset();
      form.hidden = true;
      document.querySelector('#form-intro').hidden = true;
      status.textContent = 'Thanks for reaching out. We’ll email you to arrange a call.';
    } catch {
      status.textContent = 'We couldn’t confirm delivery. Please email mike@profitlabco.com directly.';
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
    }
  });
}
