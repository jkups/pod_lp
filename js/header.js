(() => {
  /* Header: glass on scroll + progress bar + mobile menu */
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const menuBtn = $('#menu-btn');
  const menu = $('#mobile-menu');
  const glass = ['bg-cream/85', 'backdrop-blur-lg', 'shadow-sm'];
  const tilts = $$('.tilt');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-stuck', y > 10);
    glass.forEach((c) => header.classList.toggle(c, y > 10));
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    tilts.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
      el.style.setProperty('--tilt', `${reduce ? 0 : ((1 - p) * 16).toFixed(2)}deg`);
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => { menu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); }));
})();
