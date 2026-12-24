// ── HERO PARALLAX ──
const heroBgImg = document.getElementById('hero-img');
if (heroBgImg) {
  const onScroll = () => {
    const y = window.scrollY;
    heroBgImg.style.transform = `translateY(calc(-10% + ${y * 0.3}px))`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

var feedbackForm = document.querySelector('.feedback-form');
if (feedbackForm) {
  feedbackForm.addEventListener('submit', function () {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'driver_feedback_submitted', { event_category: 'driver_feedback' });
    }
  });
}
