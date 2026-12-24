// ─────────────────────────────────────────
// 1. SCROLL REVEAL — translate + opacity
// ─────────────────────────────────────────

// ─────────────────────────────────────────
// 2. HERO PARALLAX
// Animates only transform — taste-skill compliant
// Background moves at 40% of scroll speed
// ─────────────────────────────────────────
const heroParallax = document.getElementById('hero-parallax');
if (heroParallax) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        if (scrolled < heroHeight * 1.5) {
          // Range: translateY(-10%) at top → translateY(+10%) at bottom of hero
          const pct = (scrolled / heroHeight) * 20 - 10;
          heroParallax.style.transform = `translateY(${pct}%)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ─────────────────────────────────────────
// 3. BENTO CARD — zoom-in on entry
// Image starts scale(1.08), eases to scale(1.0)
// ─────────────────────────────────────────
const bentoImg = document.getElementById('bento-zoom');
if (bentoImg) {
  const bentoObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        bentoImg.classList.add('in-view');
        bentoObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  bentoObs.observe(bentoImg);

  // Override the CSS transition to use our easing
  bentoImg.style.transition = 'transform 1.1s cubic-bezier(0.32, 0.72, 0, 1)';
}

// ─────────────────────────────────────────
// 5. FINAL CTA — zoom-out reveal
// Image starts scale(1.1), eases to scale(1.0) on entry
// ─────────────────────────────────────────
const ctaImg = document.getElementById('final-cta-img');
if (ctaImg) {
  const ctaObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        ctaImg.classList.add('in-view');
        ctaObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  ctaObs.observe(ctaImg);
}

// ─────────────────────────────────────────
// 7. NAV — shadow on scroll
// ─────────────────────────────────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 8
    ? '0 1px 0 rgba(255,255,255,0.06), 0 4px 24px -4px rgba(0,0,0,0.4)'
    : '';
}, { passive: true });

(function () {
  const form = document.getElementById('hero-form');
  const btn = document.getElementById('hero-submit');
  const success = document.getElementById('hero-success');
  if (!form) return;
  const formErr = document.getElementById('hero-form-err');
  const btnLabel = btn.querySelector('span');
  const btnText = btnLabel.textContent;
  const required = Array.from(form.querySelectorAll('[required]'));

  function check(el) {
    const ok = el.validity.valid && el.value.trim() !== '';
    if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
    return ok;
  }
  required.forEach(function (el) {
    // Check on leaving a filled field, then clear the message as soon as it's fixed
    el.addEventListener('blur', function () { if (el.value) check(el); });
    el.addEventListener('input', function () { if (el.hasAttribute('aria-invalid')) check(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const invalid = required.filter(function (el) { return !check(el); });
    if (invalid.length) {
      invalid[0].focus({ preventScroll: true });
      invalid[0].scrollIntoView({ behavior: 'instant', block: 'center' });
      return;
    }
    formErr.hidden = true;
    btn.disabled = true;
    btnLabel.textContent = 'Sending…';
    fetch('https://formspree.io/f/mqeglvno', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (res) {
      if (res.ok) {
        if (typeof gtag !== 'undefined') gtag('event', 'generate_lead', { event_category: 'hero_form', event_label: 'Free property assessment' });
        form.style.display = 'none';
        success.style.display = 'flex';
        success.focus({ preventScroll: true });
        success.scrollIntoView({ behavior: 'instant', block: 'center' });
      } else {
        throw new Error();
      }
    }).catch(function () {
      btn.disabled = false;
      btnLabel.textContent = btnText;
      formErr.innerHTML = 'That didn\'t send. Please try again, or call us at <a href="tel:+18888957158">+1 888 895 7158</a>.';
      formErr.hidden = false;
    });
  });
})();
