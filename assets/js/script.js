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
