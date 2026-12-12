const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

menu.hidden = false;
menu.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const stillMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!stillMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(section => {
    if (section.getBoundingClientRect().top < innerHeight) return;
    section.classList.add('is-pending');
    observer.observe(section);
  });
}

const stage = document.querySelector('[data-tooth-stage]');
stage.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || stillMotion.matches) return;
  const bounds = stage.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
  stage.style.setProperty('--tilt-x', `${horizontal * 38}deg`);
  stage.style.setProperty('--tilt-y', `${vertical * -32}deg`);
});
stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--tilt-x');
  stage.style.removeProperty('--tilt-y');
});
