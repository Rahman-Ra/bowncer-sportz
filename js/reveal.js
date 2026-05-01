(() => {
  const items = document.querySelectorAll('.reveal, [data-reveal]');

  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.14,
    rootMargin: '0px 0px -8% 0px',
  });

  items.forEach((item) => observer.observe(item));
})();
