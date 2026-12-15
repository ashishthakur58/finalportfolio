'use strict';

document.getElementById('year').textContent = new Date().getFullYear();

/* mobile nav toggle */
const navToggleBtn = document.querySelector('[data-nav-toggle-btn]');
const navbar = document.querySelector('[data-navbar]');
const navLinks = document.querySelectorAll('[data-nav-link]');

const closeNav = () => {
  navbar.classList.remove('active');
  navToggleBtn.classList.remove('active');
};

navToggleBtn.addEventListener('click', () => {
  navbar.classList.toggle('active');
  navToggleBtn.classList.toggle('active');
});

navLinks.forEach((link) => link.addEventListener('click', closeNav));

/* header background on scroll */
const header = document.querySelector('[data-header]');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
};
document.addEventListener('scroll', onScroll);
onScroll();

/* scroll-spy for nav links */
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`[data-nav-link][href="#${entry.target.id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => spy.observe(section));

/* contact form: send in the background instead of opening the mail app */
const contactForm = document.querySelector('[data-contact-form]');
if (contactForm) {
  const status = contactForm.querySelector('[data-form-status]');
  const submitBtn = contactForm.querySelector('.btn-submit');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.className = 'form-status';
    status.textContent = 'Sending… this can take a few seconds.';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(contactForm),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success !== 'false') {
        contactForm.reset();
        status.className = 'form-status ok';
        status.textContent = 'Thanks — your message was sent. I will get back to you soon.';
      } else {
        throw new Error(result.message || 'Request failed');
      }
    } catch (error) {
      status.className = 'form-status err';
      if (error && error.name === 'AbortError') {
        status.textContent =
          'This is taking longer than usual, so your message may still arrive. If you do not hear back, email me at ashishofficial199@gmail.com.';
      } else {
        status.textContent =
          (error && error.message && error.message !== 'Failed to fetch' ? error.message + ' ' : '') +
          'Could not send the message. Please email me directly at ashishofficial199@gmail.com.';
      }
    } finally {
      clearTimeout(timeoutId);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    }
  });
}
