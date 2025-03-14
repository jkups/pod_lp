(() => {
  /* Workflow tabs with autoplay progress */
  const tabs = $$('#flow-tabs [role="tab"]');
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  let auto = !reduce;
  let flowVisible = false;
  let hoverPause = false;
  let seqTimers = [];
  const syncPlay = () => {
    const bar = $('[data-bar]', tabs.find((t) => t.getAttribute('aria-selected') === 'true'));
    if (bar && auto) bar.style.animationPlayState = (hoverPause || !flowVisible) ? 'paused' : 'running';
  };
  const select = (i, fromUser = false) => {
    if (fromUser) auto = false;
    seqTimers.forEach(clearTimeout); seqTimers = [];
    tabs.forEach((t, j) => {
      const on = j === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
      const bar = $('[data-bar]', t);
      bar.style.animation = 'none';
      bar.onanimationend = null;
      void bar.offsetWidth;
      if (auto && on) {
        bar.style.transform = '';
        bar.style.animation = 'progress 7s linear both';
        bar.onanimationend = () => select((i + 1) % tabs.length);
      } else {
        bar.style.transform = on ? 'scaleX(1)' : 'scaleX(0)';
      }
    });
    $$('[data-seq]', panels[i]).forEach((el) => {
      el.classList.remove('on');
      seqTimers.push(setTimeout(() => el.classList.add('on'), +el.dataset.delay || 1200));
    });
    syncPlay();
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i, true)));
  $('#flow-tabs').addEventListener('keydown', (e) => {
    const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    let n = null;
    if (e.key === 'ArrowRight') n = (cur + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (cur - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); select(n, true); tabs[n].focus(); }
  });
  const flow = $('#how');
  flow.addEventListener('pointerenter', () => { hoverPause = true; syncPlay(); });
  flow.addEventListener('pointerleave', () => { hoverPause = false; syncPlay(); });
  new IntersectionObserver(([e]) => { flowVisible = e.isIntersecting; syncPlay(); }, { threshold: 0.35 }).observe(flow);
  select(0);

  /* Mockup tab: click a thumbnail to preview it */
  const thumbs = $$('button[data-mock]');
  thumbs.forEach((b) => b.addEventListener('click', () => {
    thumbs.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    const main = $('#mock-main');
    main.dataset.style = b.dataset.style;
    main.style.setProperty('--garment', b.style.getPropertyValue('--garment'));
    $('#mock-main-use').setAttribute('href', `#mock-${b.dataset.mock}`);
    $('#mock-label').textContent = b.dataset.label;
  }));

  /* Video facade: load the video only on demand */
  $('#video-play').addEventListener('click', () => {
    const v = document.createElement('video');
    v.className = 'absolute inset-0 h-full w-full bg-ink object-contain';
    v.src = 'video/demo.mp4';
    v.poster = 'video/poster.jpg';
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute('controlslist', 'nodownload noremoteplayback');
    v.setAttribute('aria-label', 'From design to listing in a few steps');
    /* The right-click menu would otherwise offer "Save video as" */
    v.addEventListener('contextmenu', (e) => e.preventDefault());
    $('#video-frame').replaceChildren(v);
    v.focus();
  });
})();
