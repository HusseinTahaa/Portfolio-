document.addEventListener("DOMContentLoaded", function () {
const boardEl = document.getElementById('miniBoard');

const initialPos = [
  [0,1,0,1,0,1,0,1],
  [1,0,1,0,1,0,1,0],
  [0,1,0,1,0,1,0,1],
  [0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0],
  [2,0,2,0,2,0,2,0],
  [0,2,0,2,0,2,0,2],
  [2,0,2,0,2,0,2,0],
];
initialPos.forEach((row, r) => {
  row.forEach((cell, c) => {
    const sq = document.createElement('div');
    sq.className = 'sq ' + ((r+c)%2===0 ? 'w' : 'b');
    if (cell > 0) {
      sq.classList.add('has-piece');
      const p = document.createElement('div');
      p.className = 'piece ' + (cell === 1 || cell === 3 ? 'black' : 'white');
      if (cell === 3 || cell === 4) p.classList.add('king');
      p.style.animationDelay = `${(r*8+c)*0.04}s`;
      sq.appendChild(p);
    }
    boardEl.appendChild(sq);
  });
});

const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');
themeBtn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
});


const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));


function openLightbox(card) {
  const src = card.querySelector('img').src;
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

function submitForm() {
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg = document.getElementById('fmessage').value.trim();
  if (!name || !email || !msg) {
    alert('Please fill in your name, email, and message.');
    return;
  }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}
});