const siteMenu = document.querySelector('#site-menu');
const menuToggle = document.querySelector('.site-header .menu-toggle');

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  siteMenu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
});

siteMenu.addEventListener('close', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
});

siteMenu.addEventListener('click', (event) => {
  if (event.target === siteMenu || event.target.closest('a[href^="#"]')) siteMenu.close();
});

const checkout = document.querySelector('#checkout');
const checkoutButton = document.querySelector('[data-checkout]');

checkoutButton.addEventListener('click', () => {
  checkout.showModal();
});

checkout.addEventListener('click', (event) => {
  if (event.target !== checkout) return;

  const bounds = checkout.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;

  if (outside) checkout.close();
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveals = document.querySelectorAll(
    '.section-heading, .series-grid figure, .demo > *, .setup .split > *, .meet-grid article, '
    + '.preorder > *, .price-history h2, .price-history .split > *, .tariffs h2, .tariff, '
    + '.faq h2, .faq details, .closing .frame > *'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.add('has-entered');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  reveals.forEach((element) => revealObserver.observe(element));
}
