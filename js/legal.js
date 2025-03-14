(() => {
  /* Privacy and terms modals, opened by #privacy and #terms links (also deep-linkable) */
  const modals = $$('dialog.legal');
  const sync = () => {
    modals.forEach((d) => {
      const wanted = location.hash === `#${d.id}`;
      if (wanted && !d.open) { d.showModal(); $('.legal-body', d).scrollTop = 0; }
      else if (!wanted && d.open) d.close();
    });
  };
  modals.forEach((d) => {
    d.addEventListener('close', () => {
      if (location.hash === `#${d.id}`) history.replaceState(null, '', location.pathname + location.search);
    });
    /* A click on the backdrop closes the modal */
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  });
  addEventListener('hashchange', sync);
  sync();
})();
