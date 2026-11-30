// ===== Menu Mobile =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Animasi Skill Bar saat di-scroll =====
const skillSection = document.getElementById('skills');
let skillAnimated = false;

function animateSkills() {
  if (skillAnimated || !skillSection) return;
  const rect = skillSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    document.querySelectorAll('.fill').forEach(fill => {
      fill.style.width = fill.dataset.width;
    });
    skillAnimated = true;
  }
}

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// ===== Form Kontak =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = 'Semua field wajib diisi!';
    formMsg.style.color = '#e74c3c';
    return;
  }

  formMsg.textContent = `Terima kasih, ${name}! Pesan Anda sudah terkirim.`;
  formMsg.style.color = '#27ae60';
  form.reset();
});

// ===== Tahun Otomatis di Footer =====
document.getElementById('year').textContent = new Date().getFullYear();