// Scroll reveal animation
const revealEls = document.querySelectorAll(
  '.manifesto-text, .stat, .partner-card, .quote, .article-card, .community-inner, .section-title'
);
revealEls.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => io.observe(el));

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.style.display === 'flex';
    nav.style.display = open ? '' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '72px';
    nav.style.right = '24px';
    nav.style.background = 'var(--surface)';
    nav.style.padding = '20px';
    nav.style.borderRadius = '14px';
    nav.style.border = '1px solid var(--line)';
  });
}

// Dynamic greeting based on time of day
const banner = document.querySelector('.hero-title .accent');
if (banner) {
  const h = new Date().getHours();
  banner.textContent =
    h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening';
}
