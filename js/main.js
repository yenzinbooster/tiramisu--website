/* Tiramisù Felice — small enhancements. The site is fully readable without this file. */
(function () {
  'use strict';

  /* Mobile navigation ---------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
    window.matchMedia('(min-width: 52.01rem)').addEventListener('change', function () {
      setNav(false);
    });
  }

  /* Scroll reveal -------------------------------------------------------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Gallery lightbox ----------------------------------------------------- */
  var box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('img');
    var boxCap = box.querySelector('p');
    document.querySelectorAll('button.tile').forEach(function (tile) {
      tile.addEventListener('click', function () {
        var img = tile.querySelector('img');
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = tile.querySelector('.tile__cap').textContent;
        box.showModal();
      });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.lightbox__close')) box.close();
    });
  }

  /* Pre-select a dessert when arriving from an "Order" button ------------ */
  var dessertSelect = document.getElementById('dessert');
  if (dessertSelect) {
    var wanted = new URLSearchParams(window.location.search).get('dessert');
    if (wanted && dessertSelect.querySelector('option[value="' + wanted + '"]')) {
      dessertSelect.value = wanted;
    }
  }

  /* Contact / order forms ------------------------------------------------ */
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    var note = form.querySelector('.form-note');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        note.dataset.state = 'error';
        note.textContent = 'Please complete the highlighted fields and try again.';
        form.reportValidity();
        return;
      }
      var name = (form.querySelector('[name="name"]').value || '').trim().split(' ')[0];
      note.dataset.state = 'success';
      note.textContent = 'Thank you' + (name ? ', ' + name : '') + '. We will reply within one working day.';
      form.reset();
    });
  });

  /* Footer year ----------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
