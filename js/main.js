/* GM Tree Services - main.js
   Progressive enhancement only: the page is complete without any of this. */
(function () {
  'use strict';

  // Mark JS as available (reveals take over from the no-js visible state)
  document.body.classList.remove('no-js');

  /* ----- Footer year ----- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Mobile navigation ----- */
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      mobileNav.classList.toggle('site-header__mobile--open', !open);
    });
    // Close the menu when a link inside it is used
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('site-header__mobile--open');
      }
    });
  }

  /* ----- Scroll reveals (entrance motion, staggered) -----
     Transform + opacity only; prefers-reduced-motion is handled in CSS
     by disabling the transitions, and elements start visible without JS. */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (!reduceMotion && 'IntersectionObserver' in window && revealEls.length) {
    document.body.classList.add('js-reveal'); // take ownership of initial state
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });

    revealEls.forEach(function (el) { io.observe(el); });

    // Safety net: no content may stay hidden because something interfered
    // (a failed observer, an embedded scroll, print, or a screenshot tool).
    setTimeout(revealAll, 4000);
  } else {
    revealAll();
  }

  /* ----- Gallery lightbox: view any photo full size -----
     Real work photos, keyboard-friendly, plain page remains if JS is absent. */
  var zoomButtons = Array.prototype.slice.call(document.querySelectorAll('.work__zoom'));
  if (zoomButtons.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML =
      '<span class="lightbox__count" aria-live="polite"></span>' +
      '<button type="button" class="lightbox__close" aria-label="Close viewer">Close</button>' +
      '<div class="lightbox__stage"><img class="lightbox__img" src="" alt=""></div>' +
      '<button type="button" class="lightbox__btn lightbox__btn--prev" aria-label="Previous photo">&#8592;</button>' +
      '<button type="button" class="lightbox__btn lightbox__btn--next" aria-label="Next photo">&#8594;</button>' +
      '<p class="lightbox__caption"></p>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('.lightbox__img');
    var lbCaption = lb.querySelector('.lightbox__caption');
    var lbCount = lb.querySelector('.lightbox__count');
    var current = 0;
    var lastFocus = null;

    function items() { return zoomButtons; }

    function show(i) {
      var buttons = items();
      current = (i + buttons.length) % buttons.length;
      var img = buttons[current].querySelector('img');
      lbImg.src = img.src.replace('images/', 'images/');
      lbImg.alt = img.alt;
      lbCaption.textContent = img.alt;
      lbCount.textContent = (current + 1) + ' / ' + buttons.length;
    }

    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lightbox__close').focus();
    }

    function close() {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    zoomButtons.forEach(function (btn, i) {
      btn.addEventListener('click', function () { open(i); });
    });

    lb.querySelector('.lightbox__close').addEventListener('click', close);
    lb.querySelector('.lightbox__btn--prev').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('.lightbox__btn--next').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ----- Quote form: compose a mailto with the visitor's details ----- */
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var email = form.email.value.trim();
      var town = form.town.value.trim();
      var service = form.service.value;
      var message = form.message.value.trim();
      var status = document.getElementById('form-status');

      if (!name || !phone || !service) {
        if (status) status.textContent = 'Please add your name, phone number, and the service you need.';
        var firstBad = !name ? form.name : (!phone ? form.phone : form.service);
        firstBad.focus();
        return;
      }

      var subject = 'Quote request: ' + service + (town ? ', ' + town : '') + ' - ' + name;

      var lines = [
        'Name: ' + name,
        'Phone: ' + phone,
        email ? 'Email: ' + email : '',
        town ? 'Town: ' + town : '',
        'Service: ' + service,
        '',
        'Job details:',
        message ? message : '(none given)'
      ].filter(function (l) { return l !== ''; });

      var mailto = 'mailto:inquiries@gmtreeservices.uk' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));

      if (status) status.textContent = 'Opening your email app with the details filled in...';
      window.location.href = mailto;
    });
  }
})();
