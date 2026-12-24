// Runs on every page.
(function () {
  // "Who We Serve" menu: hover opens it in CSS; this adds click, tap and keyboard
  var dd = document.querySelector('.nav-dropdown');
  if (dd) {
    var trigger = dd.querySelector('.nav-dd-trigger');
    var setOpen = function (open) {
      dd.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!dd.classList.contains('is-open'));
    });
    document.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // Mobile menu
  var burger = document.querySelector('.nav-burger');
  var menu = document.getElementById('nav-mobile');
  if (burger && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // Fade content in as it scrolls into view; the first screen shows straight away
  var faders = document.querySelectorAll('.reveal');
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in-view'); seen.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  faders.forEach(function (el) {
    if (el.closest('.hero, .article-hero')) el.classList.add('in-view'); else seen.observe(el);
  });

  // Questions and answers: one open at a time
  var items = document.querySelectorAll('.accordion-item');
  items.forEach(function (item) {
    item.querySelector('.accordion-trigger').addEventListener('click', function () {
      var opening = !item.classList.contains('open');
      items.forEach(function (i) {
        var open = i === item && opening;
        var body = i.querySelector('.accordion-body');
        i.classList.toggle('open', open);
        i.querySelector('.accordion-trigger').setAttribute('aria-expanded', String(open));
        body.style.maxHeight = open ? body.scrollHeight + 'px' : '';
      });
    });
  });

  // Remove dated notices once their deadline has passed
  document.querySelectorAll('[data-until]').forEach(function (el) {
    if (Date.now() > Date.parse(el.dataset.until)) el.remove();
  });
})();
