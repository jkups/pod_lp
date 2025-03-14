(() => {
  /* Problem -> solution merge */
  const chaos = $('#chaos-stage');
  const mergeBtns = $$('[data-merge]');
  let mergeTouched = false;
  const setMerged = (v) => {
    chaos.classList.toggle('merged', v);
    mergeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.merge === String(v))));
  };
  mergeBtns.forEach((b) => b.addEventListener('click', () => { mergeTouched = true; setMerged(b.dataset.merge === 'true'); }));
  new IntersectionObserver((entries, obs) => entries.forEach((e) => {
    if (e.isIntersecting) { obs.disconnect(); setTimeout(() => { if (!mergeTouched) setMerged(true); }, reduce ? 0 : 1600); }
  }), { threshold: 0.6 }).observe(chaos);
})();
