// Simple smooth-scroll for nav links (in case browser doesn't do it)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Very light “fake submit” handling for inquiry
const form = document.getElementById('inquiry-form');
const messageEl = document.getElementById('form-message');

if (form && messageEl) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();

    messageEl.classList.remove('form-message--success', 'form-message--error');

    if (!name || !email) {
      messageEl.textContent = 'Please fill in your name and email so we can respond.';
      messageEl.classList.add('form-message--error');
      return;
    }

    // Here you would send the data to your backend or form service.
    // This is just a front-end placeholder.
    form.reset();
    messageEl.textContent =
      'Thank you! Your inquiry has been received. We’ll be in touch soon with a custom quote.';
    messageEl.classList.add('form-message--success');
  });
}
