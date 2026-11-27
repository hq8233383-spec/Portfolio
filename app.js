(function () {
  'use strict';
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal on scroll (hero is excluded; content stays visible without JS)
  var items = document.querySelectorAll('.section .card, .section .why, .steps li');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Contact form: needs a real endpoint (Formspree, Getform, Netlify Forms, etc.)
  var form = document.getElementById('form');
  var status = document.getElementById('status');
  function say(msg, cls) { status.textContent = msg; status.className = 'status ' + cls; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.name.value.trim() || !form.email.value.trim() || !form.message.value.trim()) {
      return say('Please fill in your name, email and message.', 'err');
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.value)) {
      return say('Please enter a valid email address.', 'err');
    }
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      return say('Form not connected yet. Add your form service endpoint to the form action (see README).', 'err');
    }
    say('Sending…', 'ok');
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); say('Thanks! Your message was sent.', 'ok');
      })
      .catch(function () { say('Could not send. Please email me directly.', 'err'); });
  });
})();