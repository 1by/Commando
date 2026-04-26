(() => {
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    header.classList.toggle('is-elevated', window.scrollY > 4);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const nav = document.querySelector('.primary-nav');
  const toggle = nav?.querySelector('.nav-toggle');
  toggle?.addEventListener('click', () => {
    const open = nav.dataset.open === 'true';
    nav.dataset.open = String(!open);
    toggle.setAttribute('aria-expanded', String(!open));
  });

  nav?.querySelectorAll('.nav-menu a').forEach((a) => {
    a.addEventListener('click', () => {
      nav.dataset.open = 'false';
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });
})();
