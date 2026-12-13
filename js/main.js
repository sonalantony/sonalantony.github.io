// App shell: hash router, nav, scroll reveals, filters.
//
// Routes
//   #/                 home
//   #/journey|work|archive|about|contact   home, scrolled to that section
//   #/work/<slug>      project page
//   #/archive/<slug>   field-note page

import { home, projectPage, entryPage, notFound, metaFor, render } from './components.js';

const app = document.getElementById('main');
const header = document.querySelector('.site-header');
const menuBtn = document.querySelector('.menu-btn');
const SECTIONS = ['journey', 'work', 'archive', 'about', 'contact'];
const DEFAULT_TITLE = document.title;
const metaDesc = document.querySelector('meta[name="description"]');
const DEFAULT_DESC = metaDesc.content;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

let view = null;           // 'home' | 'detail'
let revealIO = null;
let spyIO = null;

/* ---------- metadata ---------- */
function setMeta(title = DEFAULT_TITLE, description = DEFAULT_DESC) {
  document.title = title;
  metaDesc.content = description;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
}

/* ---------- nav ---------- */
function setActive(name) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (a.dataset.nav === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}
function closeMenu() {
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = 'Menu';
}
menuBtn.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.getElementById('primary-nav').addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });

/* ---------- reveals + scroll-spy ---------- */
function observe() {
  revealIO?.disconnect();
  spyIO?.disconnect();
  const items = app.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach((el) => revealIO.observe(el));
  }
  if (view === 'home' && 'IntersectionObserver' in window) {
    spyIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id === 'top' ? null : en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    app.querySelectorAll(':scope > section[id]').forEach((s) => spyIO.observe(s));
  }
}

/* ---------- filters (work + archive) ---------- */
app.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  const group = chip.closest('[data-filter]');
  const value = chip.dataset.value;
  group.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  const list = group.closest('section').querySelector('.rows');
  list.querySelectorAll('.row').forEach((row) => {
    row.hidden = !(value === '*' || row.dataset.cat === value);
    row.classList.add('in');
  });
});

/* ---------- routing ---------- */
const parse = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);

function mount(markup, kind) {
  app.innerHTML = render(markup);
  view = kind;
  document.body.dataset.view = kind;
}

function route() {
  const [a, b] = parse();
  closeMenu();

  // Detail pages
  if ((a === 'work' || a === 'archive') && b) {
    const page = a === 'work' ? projectPage(b) : entryPage(b);
    if (!page) { mount(notFound(), 'detail'); setMeta('Not found — Sonal Antony'); setActive(null); }
    else {
      mount(page, 'detail');
      const m = metaFor(a, b);
      setMeta(m.title, m.description);
      setActive(a);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    app.focus({ preventScroll: true });
    observe();
    return;
  }

  // Home (+ optional section)
  if (a && !SECTIONS.includes(a)) {
    mount(notFound(), 'detail'); setMeta('Not found — Sonal Antony'); setActive(null);
    window.scrollTo({ top: 0, behavior: 'instant' }); observe(); return;
  }
  const fresh = view !== 'home';
  if (fresh) { mount(home(), 'home'); observe(); }
  setMeta();
  const target = a ? document.getElementById(a) : null;
  if (target) {
    // On first paint jump instantly, otherwise scroll smoothly.
    target.scrollIntoView({ behavior: fresh || reduceMotion ? 'instant' : 'smooth', block: 'start' });
    setActive(a);
  } else {
    window.scrollTo({ top: 0, behavior: fresh || reduceMotion ? 'instant' : 'smooth' });
    setActive(null);
  }
}

window.addEventListener('hashchange', route);
// Re-clicking a link to the current hash doesn't fire hashchange — handle it so it still scrolls.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute('href') === location.hash.replace(/^$/, '#/')) { e.preventDefault(); route(); }
});
route();
document.documentElement.classList.add('ready');
