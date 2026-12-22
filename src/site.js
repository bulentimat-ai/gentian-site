// Everything on the site works without this file; it adds movement, tabs and the film.
const root = document.documentElement;
root.classList.add('js');
const $ = (s, el = document) => el.querySelector(s);
const all = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Appear once, when reached.
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
for (const el of all('[data-reveal]')) seen.observe(el);
const train = $('[data-train]');
// The train waits outside the picture, so its valley is watched instead.
if (train) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { train.classList.add('is-in'); o.disconnect(); } }, { threshold: 0.35 }).observe(train.parentElement);

// The header is clear over the opening picture and solid below it.
const top = $('[data-top]');
const hero = $('.hero');
if (hero) new IntersectionObserver(([e]) => top.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-72px 0px 0px 0px', threshold: 0 }).observe(hero);

// The strip that offers the app stays closed until the tab is closed.
$('[data-get-close]').addEventListener('click', () => {
  root.classList.remove('get-app');
  try { sessionStorage.setItem('get-app-closed', '1'); } catch { /* private mode: it simply comes back */ }
});

// The menu closes after a choice, with Escape, and when something else is pressed.
const menu = $('[data-menu]');
menu.addEventListener('click', (e) => { if (e.target.closest('nav a')) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
addEventListener('pointerdown', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });

// Tabs, as WAI-ARIA describes them. Before this runs they are links to the panels.
for (const box of all('[data-tabs]')) {
  const tabs = all('[data-tab]', box);
  const panels = all('[data-panel]', box);
  const list = tabs[0].parentElement;
  const wide = matchMedia('(min-width: 1081px)');
  const direct = () => list.setAttribute('aria-orientation', wide.matches ? 'vertical' : 'horizontal');
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Premium features');
  direct();
  wide.addEventListener('change', direct);
  const choose = (i, focus) => {
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; panels[n].hidden = n !== i; });
    if (focus) tabs[i].focus({ preventScroll: true });
    if (!wide.matches) list.scrollTo({ left: tabs[i].offsetLeft - 24, behavior: calm.matches ? 'auto' : 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    t.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
    t.addEventListener('click', (e) => { e.preventDefault(); choose(i); });
    t.addEventListener('keydown', (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); choose((to + tabs.length) % tabs.length, true); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); choose(i); }
    });
  });
  choose(0);
}

// Collections open one at a time.
const cards = all('[data-card]');
const openCard = (card) => cards.forEach((c) => { c.classList.toggle('is-open', c === card); $('button', c)?.setAttribute('aria-expanded', c === card); });
const wideCards = matchMedia('(min-width: 901px)');
const gallery = $('[data-gallery]');
const arrangeCards = () => {
  // On a small screen the row is scrolled, which must also work from the keyboard.
  if (wideCards.matches) gallery.removeAttribute('tabindex'); else gallery.tabIndex = 0;
  for (const c of cards) {
    const h = $('h3', c);
    if (wideCards.matches && !$('button', h)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = h.textContent;
      b.setAttribute('aria-expanded', c.classList.contains('is-open'));
      h.replaceChildren(b);
    } else if (!wideCards.matches) h.textContent = h.textContent;
  }
};
if (cards.length) {
  arrangeCards();
  wideCards.addEventListener('change', arrangeCards);
  for (const c of cards) {
    c.addEventListener('click', () => openCard(c));
    c.addEventListener('focusin', () => openCard(c));
    let wait;
    c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') wait = setTimeout(() => openCard(c), 140); });
    c.addEventListener('pointerleave', () => clearTimeout(wait));
  }
}

// The row of screens gets arrows.
const rail = $('[data-rail]');
if (rail) {
  const [prev, next] = [$('[data-prev]'), $('[data-next]')];
  $('[data-arrows]').hidden = false;
  const step = (d) => rail.scrollBy({ left: d * Math.max(284, rail.clientWidth * 0.6), behavior: calm.matches ? 'auto' : 'smooth' });
  const ends = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  rail.addEventListener('scroll', ends, { passive: true });
  ends();
}

// The film is only loaded when somebody asks for it.
const film = $('[data-film]');
const dialog = $('[data-dialog]');
if (film && dialog.showModal) {
  const video = $('video', dialog);
  film.hidden = false;
  film.addEventListener('click', () => { video.src ||= video.dataset.src; dialog.showModal(); video.play().catch(() => {}); });
  dialog.addEventListener('close', () => video.pause());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}
