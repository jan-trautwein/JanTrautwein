/* Free websites page: FAQ toggles and the hero entrance. No dependencies. */
(function () {
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item'), answer = item.querySelector('.faq-answer');
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      item.classList.toggle('open', !open);
      answer.hidden = open;
    });
  });
  requestAnimationFrame(function () { document.documentElement.classList.add('ws-ready'); });
})();
