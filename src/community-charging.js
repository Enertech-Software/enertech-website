// Hero parallax
(function() {
  var bg = document.getElementById('heroBg');
  if (!bg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('scroll', function() {
    bg.style.transform = 'translateY(' + (window.scrollY * 0.25) + 'px)';
  }, { passive: true });
})();
