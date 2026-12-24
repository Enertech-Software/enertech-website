// ── HERO PARALLAX ──
const heroBgImg = document.getElementById('hero-img');
if (heroBgImg) {
  window.addEventListener('scroll', () => {
    heroBgImg.style.transform = `translateY(calc(-10% + ${window.scrollY * 0.3}px))`;
  }, { passive: true });
}

// ── PROCESS STEP NAV — highlight active step on scroll ──
const steps = document.querySelectorAll('.process-step');
const navItems = document.querySelectorAll('.process-nav-item');

const stepObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navItems.forEach(n => {
        n.classList.toggle('active', n.dataset.step === id);
      });
    }
  });
}, { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' });

steps.forEach(s => stepObs.observe(s));

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = document.getElementById(item.dataset.step);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── REVENUE BARS — animate in when visible ──
const barProperty = document.getElementById('bar-property');
const barEntertech = document.getElementById('bar-enertech');
if (barProperty && barEntertech) {
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => {
          barProperty.style.width = '42%';
          barEntertech.style.width = '58%';
        }, 200);
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  barObs.observe(barProperty.closest('.revenue-visual'));
}
