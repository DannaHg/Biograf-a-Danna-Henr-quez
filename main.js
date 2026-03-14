/* ═══════════════════════════════════════════════════
   main.js — Danna Marcela Henríquez Gómez
   ═══════════════════════════════════════════════════ */

// ─── Mobile menu toggle ───
const tbToggle = document.getElementById('tbToggle');
const tbMenu   = document.getElementById('tbMenu');
if (tbToggle) {
  tbToggle.addEventListener('click', () => {
    tbMenu.classList.toggle('open');
  });
}
function closeMobileMenu() {
  if (tbMenu) tbMenu.classList.remove('open');
}

// ─── Active sidenav dot on scroll ───
const sections = document.querySelectorAll('section[id]');
const snavLinks = document.querySelectorAll('.snav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) current = sec.getAttribute('id');
  });
  snavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}
window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// ─── Timeline horizontal scroll progress bar ───
const tl2Track    = document.querySelector('.tl2-track');
const tlProgress  = document.getElementById('tlProgress');
if (tl2Track && tlProgress) {
  tl2Track.addEventListener('scroll', () => {
    const max  = tl2Track.scrollWidth - tl2Track.clientWidth;
    const pct  = max > 0 ? (tl2Track.scrollLeft / max) * 100 : 0;
    tlProgress.style.width = pct + '%';
  });
}

// ─── Gallery modal ───
const galModal = document.getElementById('galModal');
if (galModal) {
  galModal.addEventListener('show.bs.modal', (e) => {
    const trigger = e.relatedTarget;
    document.getElementById('modalImg').src         = trigger.dataset.img;
    document.getElementById('modalCaption').textContent = trigger.dataset.caption;
  });
}

// ─── Contact form ───
function sendMsg() {
  const inputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
  let valid = true;
  inputs.forEach(i => {
    if (i.required && !i.value.trim()) { i.style.borderColor = '#e88'; valid = false; }
    else i.style.borderColor = '';
  });
  if (!valid) return;

  const btn = document.querySelector('#contactForm button');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando…';

  setTimeout(() => {
    btn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Enviar mensaje';
    btn.disabled = false;
    inputs.forEach(i => (i.value = ''));
    const fb = document.getElementById('formMsg');
    fb.classList.remove('d-none');
    setTimeout(() => fb.classList.add('d-none'), 4000);
  }, 1600);
}

// ─── Scroll-reveal ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.logro-card, .empresa-card, .gallery-item, .tl2-card, .bio2-tile').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});