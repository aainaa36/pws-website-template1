const $ = id => document.getElementById(id);

// Mobile menu
$('burger').addEventListener('click', () => {
  const open = $('menu').classList.toggle('open');
  $('burger').setAttribute('aria-expanded', open);
});
$('menu').addEventListener('click', e => { if (e.target.closest('a')) $('menu').classList.remove('open'); });

// Hero slides
const slides = [...document.querySelectorAll('.slide')], dots = $('hdots');
let cur = 0, timer;
slides.forEach((_, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (i + 1)); b.onclick = () => { go(i); start(); }; dots.appendChild(b); });
function go(i) { cur = i; slides.forEach((s, n) => s.classList.toggle('on', n === i)); [...dots.children].forEach((d, n) => d.classList.toggle('on', n === i)); }
function start() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go((cur + 1) % slides.length), 6000); }
go(0); start();

// Search + Load more
const cards = [...document.querySelectorAll('.fac')];
let loaded = false, filtering = false;
function render() {
  const loc = $('fLoc').value, type = $('fType').value;
  let shown = 0;
  cards.forEach(c => {
    const ok = (!loc || c.dataset.loc === loc) && (!type || c.dataset.type.split(' ').includes(type));
    const visible = ok && (loaded || filtering || !c.classList.contains('extra'));
    c.style.display = visible ? 'flex' : 'none';
    if (visible) shown++;
  });
  $('none').hidden = shown > 0;
  $('more').hidden = loaded || filtering;
}
$('search').addEventListener('submit', e => { e.preventDefault(); filtering = !!($('fLoc').value || $('fType').value); render(); $('facilities').scrollIntoView({ behavior: 'smooth' }); });
$('more').addEventListener('click', () => { loaded = true; render(); });
render();

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
