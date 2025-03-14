(() => {
  /* Shared style data */
  const STYLES = {
    deco:      { label: 'Art Deco',       kw: ['art deco poster', 'gold geometric', 'sunburst design', 'luxury graphic'], theme: 'Sunrise over mountains', mood: 'Elegant' },
    watercolor:{ label: 'Watercolor',     kw: ['watercolor landscape', 'soft pastel', 'dreamy mountain art', 'painted sunrise'], theme: 'Soft pastel landscape', mood: 'Calm' },
    vintage:   { label: 'Vintage Poster', kw: ['vintage travel poster', 'retro national park', 'distressed print', 'nostalgic outdoors'], theme: 'Retro travel', mood: 'Nostalgic' },
    pop:       { label: 'Pop Art',        kw: ['pop art', 'bold graphic', 'comic halftone', 'colorful statement'], theme: 'Bold sunrise', mood: 'Playful' },
    bauhaus:   { label: 'Bauhaus',        kw: ['bauhaus design', 'geometric modern', 'mid-century graphic', 'minimal shapes'], theme: 'Geometric landscape', mood: 'Modern' },
    synthwave: { label: 'Synthwave',      kw: ['synthwave', 'retro 80s sunset', 'neon outrun', 'vaporwave mountains'], theme: 'Neon sunset', mood: 'Electric' },
  };
  const styleKeys = Object.keys(STYLES);

  /* Hero: example prompts drive the card stack */
  const PRODUCTS = {
    tee: { id: 'mock-tee', copy: 'T-Shirt' },
    hoodie: { id: 'mock-hoodie', copy: 'Hoodie' },
    mug: { id: 'mock-mug', copy: 'Mug' },
  };
  const IDEAS = [
    { text: 'A black tee with a line-art mountain, on my Shopify store.', style: 'deco', product: 'tee', market: 'Shopify' },
    { text: 'A watercolor sunrise mug for Amazon US.', style: 'watercolor', product: 'mug', market: 'Amazon US' },
    { text: 'A vintage national park hoodie for Amazon Canada.', style: 'vintage', product: 'hoodie', market: 'Amazon CA' },
    { text: 'A synthwave sunset tee for Amazon Australia.', style: 'synthwave', product: 'tee', market: 'Amazon AU' },
  ];
  const promptEl = $('#hero-prompt');
  let idea = 0, typing = 0, heroTouched = false, heroVisible = true;
  const showIdea = async (i) => {
    const it = IDEAS[i];
    const prod = PRODUCTS[it.product];
    $('#hero-art').dataset.style = it.style;
    $('#hero-mock-wrap').dataset.style = it.style;
    $('#hero-mock').setAttribute('href', `#${prod.id}`);
    $('#hero-market').textContent = it.market;
    $('#hero-title-copy').textContent = `${STYLES[it.style].label} Mountain ${prod.copy}, Landscape Gift`;
    const id = ++typing;
    if (reduce) { promptEl.textContent = it.text; return; }
    promptEl.classList.add('typing-caret');
    for (let n = 1; n <= it.text.length; n++) {
      if (id !== typing) return;
      promptEl.textContent = it.text.slice(0, n);
      await sleep(28);
    }
    promptEl.classList.remove('typing-caret');
  };
  const nextIdea = () => { idea = (idea + 1) % IDEAS.length; showIdea(idea); };
  $('#hero-next').addEventListener('click', () => { heroTouched = true; nextIdea(); });
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($('#hero'));
  if (!reduce) {
    setInterval(() => { if (!heroTouched && !document.hidden && heroVisible) nextIdea(); }, 5200);

    const words = ['Amazon', 'Shopify'];
    const rot = $('#word-rotator');
    let wi = 0;
    setInterval(async () => {
      if (document.hidden || !heroVisible) return;
      rot.style.opacity = '0'; rot.style.transform = 'translateY(-12px)';
      await sleep(300);
      wi = (wi + 1) % words.length;
      rot.textContent = words[wi];
      rot.style.transition = 'none'; rot.style.transform = 'translateY(12px)';
      void rot.offsetWidth;
      rot.style.transition = ''; rot.style.opacity = '1'; rot.style.transform = 'translateY(0)';
    }, 2800);

    const stage = $('#hero');
    const layers = $$('[data-depth]');
    if (matchMedia('(pointer: fine)').matches) {
      stage.addEventListener('pointermove', (e) => {
        const dx = e.clientX / innerWidth - 0.5;
        const dy = e.clientY / innerHeight - 0.5;
        layers.forEach((l) => { const d = +l.dataset.depth; l.style.translate = `${(-dx * d).toFixed(1)}px ${(-dy * d).toFixed(1)}px`; });
      });
      stage.addEventListener('pointerleave', () => layers.forEach((l) => { l.style.translate = '0 0'; }));
    }
  }
})();
