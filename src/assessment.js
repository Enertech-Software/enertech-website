// ── FORM VALIDATION & SUBMIT ──
const form = document.getElementById('assessment-form');
const successState = document.getElementById('form-success');

function validateField(input) {
  const required = input.hasAttribute('required');
  if (!required) return true;
  let valid = true;
  if (input.tagName === 'SELECT') {
    valid = input.value !== '';
  } else if (input.type === 'email') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  } else {
    valid = input.value.trim().length > 0;
  }
  input.classList.toggle('error', !valid);
  if (valid) input.removeAttribute('aria-invalid'); else input.setAttribute('aria-invalid', 'true');
  return valid;
}

const typeGroup = document.getElementById('type-group');
const formErr = document.getElementById('form-err');
const btn = document.getElementById('submit-btn');
const btnHtml = btn.innerHTML;

function validateType() {
  const ok = !!form.querySelector('[name="property_type"]:checked');
  typeGroup.classList.toggle('error', !ok);
  return ok;
}
typeGroup.addEventListener('change', validateType);

// Check on leaving a filled field, then clear the message as soon as it's fixed
form.querySelectorAll('.field-input, .field-select').forEach(input => {
  input.addEventListener('blur', () => { if (input.value) validateField(input); });
  input.addEventListener('input', () => {
    if (input.classList.contains('error')) validateField(input);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate all required fields
  let allValid = true;
  form.querySelectorAll('.field-input[required], .field-select[required]').forEach(input => {
    if (!validateField(input)) allValid = false;
  });

  if (!validateType()) allValid = false;

  if (!allValid) {
    // Move to the first problem
    const firstError = form.querySelector('.error');
    const target = firstError === typeGroup ? typeGroup.querySelector('input') : firstError;
    target.focus({ preventScroll: true });
    firstError.scrollIntoView({ behavior: 'instant', block: 'center' });
    return;
  }

  // Show loading state
  formErr.hidden = true;
  btn.textContent = 'Sending…';
  btn.disabled = true;

  fetch('https://formspree.io/f/mqeglvno', {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new FormData(form)
  })
  .then(res => {
    if (res.ok) {
      gtag('event', 'generate_lead', { event_category: 'assessment_form', event_label: 'Free property assessment' });
      form.style.display = 'none';
      successState.style.display = 'flex';
      successState.focus({ preventScroll: true });
      successState.scrollIntoView({ behavior: 'instant', block: 'center' });
    } else {
      return res.json().then(data => { throw new Error(data.error || 'Submission failed'); });
    }
  })
  .catch(() => {
    btn.innerHTML = btnHtml;
    btn.disabled = false;
    formErr.innerHTML = 'That didn\'t send. Please try again, or call us at <a href="tel:+18888957158">+1 888 895 7158</a>.';
    formErr.hidden = false;
  });
});
