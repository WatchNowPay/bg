// Smooth scroll for internal links
const internalLinks = document.querySelectorAll('a[href^="#"]');
for (const link of internalLinks) {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const el = document.querySelector(targetId);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Elevate header when scrolling
const header = document.querySelector('.site-header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY || window.pageYOffset;
  if (!header) return;
  header.style.boxShadow = y > 6 ? '0 6px 18px rgba(0,0,0,0.35)' : 'none';
  lastY = y;
}); 