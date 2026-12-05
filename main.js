// Nav hamburger
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Agenda: tudo com data-end (card do show, aviso no hero, JSON-LD) some depois do show.
// Sem shows futuros, mostra o texto .agenda-empty.
const agoraMs = Date.now();
document.querySelectorAll('[data-end]').forEach(el => {
  if (Date.parse(el.dataset.end) < agoraMs) el.remove();
});
const shows = document.querySelector('.shows');
if (shows && !shows.querySelector('.show')) {
  shows.remove();
  const vazio = document.querySelector('.agenda-empty');
  if (vazio) vazio.hidden = false;
}

// Logo roxa enquanto o hero está sob a nav
const hero = document.getElementById('hero');
const nav = document.querySelector('.nav');
if (hero && nav && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) =>
    nav.classList.toggle('on-hero', e.isIntersecting),
    { rootMargin: '-66px 0px 0px 0px' }
  ).observe(hero);
}

// Logo → scroll to the very top (sticky header + scroll-padding make #top fall short)
const navBrand = document.querySelector('.nav-brand');
if (navBrand) navBrand.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Ao Vivo: lightbox gallery with prev/next (arrows + keyboard)
const lb = document.getElementById('lightbox');
if (lb) {
  const lbImg = lb.querySelector('.lightbox-img');
  const gImgs = Array.from(document.querySelectorAll('.gallery img'));
  let idx = 0;
  const show = i => {
    idx = (i + gImgs.length) % gImgs.length;
    const img = gImgs[idx];
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
  };
  const openLb = i => { show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeLb = () => { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; };
  gImgs.forEach((img, i) => img.addEventListener('click', () => openLb(i)));
  lb.querySelector('.lightbox-prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lightbox-next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
  });
}
