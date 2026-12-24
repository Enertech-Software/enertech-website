// ── HERO PARALLAX ──
const heroImg = document.getElementById('hero-img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    heroImg.style.transform = `translateY(calc(-10% + ${window.scrollY * 0.25}px))`;
  }, { passive: true });
}
