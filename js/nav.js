(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('[data-nav-toggle]');
  const overlay = document.querySelector('[data-nav-overlay]');
  const navLinks = overlay ? overlay.querySelectorAll('a') : [];

  if (!header || !toggle || !overlay) return;

  const setOpen = (open) => {
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    overlay.setAttribute('aria-hidden', String(!open));
    if (open) {
      const firstLink = overlay.querySelector('a');
      firstLink?.focus();
    } else {
      toggle.focus();
    }
  };

  const syncScrollState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 60);
  };

  toggle.addEventListener('click', () => {
    setOpen(!header.classList.contains('is-open'));
  });

  navLinks.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) setOpen(false);
  });

  window.addEventListener('scroll', syncScrollState, { passive: true });
  syncScrollState();
})();
