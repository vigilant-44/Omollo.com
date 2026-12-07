/* Portfolio interactions: scroll-spy, smooth nav, reveal, back-to-top, contact form */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Footer year
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  // Nav: close the mobile menu after clicking a link (Bootstrap 3 collapse)
  var navLinks = $$('#mainNav a.scroll-link');
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      var menu = $('#main-nav');
      if (menu && menu.classList.contains('in') && window.jQuery) window.jQuery(menu).collapse('hide');
    });
  });

  // Scroll-spy: highlight the nav link of the section in view
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(function (a) {
      a.parentNode.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  }
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // Reveal-on-scroll
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // Back-to-top button
  var topBtn = $('.topHome');
  function onScroll() { if (topBtn) topBtn.classList.toggle('show', window.pageYOffset > 400); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Contact form: validate, then open the visitor's email app with the message filled in
  var form = $('#contactfrm');
  if (form) {
    var result = $('.result', form.parentNode) || $('.result');
    var show = function (msg, type) { result.textContent = msg; result.className = 'result ' + (type || ''); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name, email = form.email, msg = form.comment;
      [name, email, msg].forEach(function (f) { f.classList.remove('invalid'); });

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      var bad = null;
      if (name.value.trim().length < 2) bad = name;
      else if (!emailOk) bad = email;
      else if (msg.value.trim().length < 10) bad = msg;

      if (bad) {
        bad.classList.add('invalid'); bad.focus();
        return show(bad === name ? 'Please enter your name (at least 2 characters).'
          : bad === email ? 'Please enter a valid email address.'
          : 'Please enter a message (at least 10 characters).', 'error');
      }

      var subject = 'Portfolio enquiry from ' + name.value.trim();
      var body = msg.value.trim() + '\n\n— ' + name.value.trim() + ' (' + email.value.trim() + ')';
      window.location.href = 'mailto:isaacoidho@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      show('Opening your email app… if nothing opens, write to isaacoidho@gmail.com.', 'ok');
      form.reset();
    });
  }
})();