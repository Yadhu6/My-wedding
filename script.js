const weddingDate = new Date('2027-01-24T10:45:00+05:30');

function updateCountdown() {
  const now = new Date();
  let diff = weddingDate - now;
  const note = document.getElementById('countdown-note');
  if (diff <= 0) {
    diff = 0;
    note.textContent = 'Our wedding day is here. ♥';
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(days).padStart(3, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(mins).padStart(2, '0');
  document.getElementById('seconds').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

const petalWrap = document.querySelector('.petals');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('span');
    p.style.left = `${Math.random() * 100}vw`;
    p.style.animationDuration = `${9 + Math.random() * 10}s`;
    p.style.animationDelay = `${-Math.random() * 15}s`;
    p.style.opacity = `${0.2 + Math.random() * 0.5}`;
    p.style.transform = `scale(${0.6 + Math.random()})`;
    petalWrap.appendChild(p);
  }
}
