(() => {
  /* FAQ: keep one item open at a time */
  const faqs = $$('#faq-list details');
  faqs.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
  }));
})();
