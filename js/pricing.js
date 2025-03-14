(() => {
  /* Pricing toggle: yearly price = 10 x monthly ("2 months free"), yearly credits = 12 x monthly.
     Assistant credits are half the plan credits. */
  const toggle = $('#bill-toggle');
  const knob = $('#bill-knob');
  const plans = $$('[data-plan]');
  const tweenNumber = (el, to) => {
    const from = parseFloat(el.textContent.replace(/,/g, '')) || 0;
    if (reduce || from === to) { el.textContent = to.toLocaleString('en-US'); return; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 450);
      el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const setBilling = (yearly) => {
    toggle.setAttribute('aria-checked', String(yearly));
    knob.style.transform = yearly ? 'translateX(28px)' : 'translateX(0)';
    $('#bill-monthly-label').classList.toggle('text-ink/50', yearly);
    $('#bill-yearly-label').classList.toggle('text-ink/50', !yearly);
    plans.forEach((p) => {
      const m = +p.dataset.monthly;
      tweenNumber($('[data-price]', p), yearly ? m * 10 : m);
      const credits = +p.dataset.credits * (yearly ? 12 : 1);
      tweenNumber($('[data-plan-credits]', p), credits);
      tweenNumber($('[data-assist-credits]', p), credits * 0.5);
      $('[data-period]', p).textContent = yearly ? '/ year' : '/ month';
      $('[data-save]', p).textContent = yearly ? `2 months free · save $${(m * 2).toLocaleString('en-US')}` : '';
    });
  };
  toggle.addEventListener('click', () => setBilling(toggle.getAttribute('aria-checked') !== 'true'));
})();
