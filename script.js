// Aditya Auto Mobiles — site script
document.addEventListener('DOMContentLoaded', function () {

  /* Mobile menu toggle */
  var toggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      var expanded = navLinks.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* Highlight current page in nav */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  /* FAQ accordion toggle */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
      });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* Booking / contact form validation */
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var requiredFields = form.querySelectorAll('[data-required]');
      requiredFields.forEach(function (field) {
        var wrap = field.closest('.field');
        var value = field.value.trim();
        var ok = value.length > 0;

        if (field.type === 'email' && ok) {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        if (field.type === 'tel' && ok) {
          ok = /^[0-9+\-\s]{8,15}$/.test(value);
        }

        if (ok) {
          wrap.classList.remove('invalid');
        } else {
          wrap.classList.add('invalid');
          valid = false;
        }
      });

      var msg = document.getElementById('form-msg');
      if (valid) {
        form.reset();
        msg.textContent = 'Request received. Our service desk will call you back to confirm your slot.';
        msg.classList.add('show', 'success');
      } else {
        msg.classList.remove('show', 'success');
      }
    });
  }
});
