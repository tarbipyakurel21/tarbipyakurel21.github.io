// Light/dark theme: follow the device setting until the visitor picks one.
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
root.dataset.theme = saved || (prefersDark ? 'dark' : 'light');

const themeButton = document.getElementById('theme');
const themeIcon = () => {
  themeButton.firstElementChild.className = 'uil uil-' + (root.dataset.theme === 'dark' ? 'sun' : 'moon');
};
themeIcon();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeIcon();
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Highlight the nav link for the section on screen.
const links = document.querySelectorAll('.menu a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('active', a.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

// Mobile menu
const menu = document.getElementById('menu');
const toggle = document.getElementById('toggle');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach((a) => a.addEventListener('click', () => setMenu(false)));

// Qualification tabs
const tabs = document.querySelectorAll('[data-tab]');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => {
    t.setAttribute('aria-selected', t === tab);
    document.getElementById(t.dataset.tab).hidden = t !== tab;
  });
}));

// Research pop-ups: open from "View more", close by clicking outside
document.querySelectorAll('[data-modal]').forEach((button) => {
  const dialog = document.getElementById(button.dataset.modal);
  button.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
});

// Project slider
const track = document.querySelector('.track');
const slides = [...track.children];
const dots = document.querySelector('.dots');
const current = () => Math.round(track.scrollLeft / track.clientWidth);
const go = (i) => track.scrollTo({ left: ((i + slides.length) % slides.length) * track.clientWidth, behavior: 'smooth' });

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show project ' + (i + 1));
  dot.addEventListener('click', () => go(i));
  dots.appendChild(dot);
});
const markDot = () => [...dots.children].forEach((d, i) => d.classList.toggle('active', i === current()));
track.addEventListener('scroll', markDot);
markDot();
document.querySelector('.prev').addEventListener('click', () => go(current() - 1));
document.querySelector('.next').addEventListener('click', () => go(current() + 1));

// Header shadow and back-to-top button after scrolling
const onScroll = () => {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 40);
  document.querySelector('.to-top').classList.toggle('show', window.scrollY > 500);
};
window.addEventListener('scroll', onScroll);
onScroll();
