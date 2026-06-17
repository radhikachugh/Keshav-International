/* ── NAV ── */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(l =>
  l.addEventListener('click', () =>
    document.getElementById('navLinks').classList.remove('open')
  )
);

window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 50 ? '0 4px 24px rgba(0,0,0,0.1)' : 'none';
});

/* ── THEME TOGGLE ── */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('toggleIcon').textContent = isDark ? '🌙' : '☀️';
  document.getElementById('toggleLabel').textContent = isDark ? 'Dark' : 'Light';
  localStorage.setItem('ki-theme', isDark ? 'light' : 'dark');
}

// Restore saved preference on load
(function () {
  const saved = localStorage.getItem('ki-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('toggleIcon').textContent = '☀️';
    document.getElementById('toggleLabel').textContent = 'Light';
  }
})();

/* ── PRODUCTS FILTER ── */
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach((card, i) => {
    const show = cat === 'all' || card.dataset.category === cat;
    card.style.display = show ? 'block' : 'none';
    if (show) card.style.animation = `fadeUp 0.5s ease ${i * 0.06}s both`;
  });
}

/* ── CONTACT FORM ── */
function submitForm() {
  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!fname || !email) {
    alert('Please enter your name and email to proceed.');
    return;
  }
  document.getElementById('formContent').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
}

/* ── SCROLL REVEAL ── */
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.product-card,.fabric-card,.machine-card,.mfg-stat,.highlight,.why-item,.about-stat'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
  obs.observe(el);
});
