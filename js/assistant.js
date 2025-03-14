(() => {
  /* Assistant demo: plays up to the approval card, then waits */
  const chatLog = $('#chat-log');
  const approve = $('#chat-approve');
  const status = $('#listing-status');
  const steps = $$('.chat-step');
  const before = steps.filter((s) => !s.classList.contains('chat-after'));
  const after = steps.filter((s) => s.classList.contains('chat-after'));
  let chatRun = 0;
  const reveal = async (list, id) => {
    for (const s of list) {
      if (id !== chatRun) return false;
      s.classList.add('show');
      chatLog.scrollTo({ top: chatLog.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
      await sleep(reduce ? 0 : 850);
    }
    return id === chatRun;
  };
  const playChat = () => {
    const id = ++chatRun;
    steps.forEach((s) => s.classList.remove('show'));
    chatLog.scrollTop = 0;
    approve.disabled = false;
    approve.textContent = 'Approve';
    status.textContent = 'Not published yet';
    status.className = 'mt-3 inline-flex rounded-full bg-sun/40 px-3 py-1 text-sm font-semibold';
    reveal(before, id);
  };
  approve.addEventListener('click', async () => {
    approve.disabled = true;
    approve.textContent = 'Approved ✓';
    if (!(await reveal(after, chatRun))) return;
    status.textContent = '✓ Live on Amazon';
    status.className = 'mt-3 inline-flex animate-pop rounded-full bg-mint/30 px-3 py-1 text-sm font-semibold text-[#0b7a4b]';
  });
  $('#chat-replay').addEventListener('click', playChat);
  new IntersectionObserver((entries, obs) => entries.forEach((e) => {
    if (e.isIntersecting) { obs.disconnect(); playChat(); }
  }), { threshold: 0.35 }).observe($('#chat'));

  /* Trust level */
  const TRUST = [
    'It decides little on its own and checks more choices with you.',
    'A balance: it makes some choices and checks others with you.',
    'It decides more on its own, so you answer fewer questions.',
  ];
  const trustBtns = $$('[data-trust]');
  trustBtns.forEach((b) => b.addEventListener('click', () => {
    trustBtns.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    $('#trust-text').textContent = TRUST[+b.dataset.trust];
    $('#trust-meter').style.width = `${(+b.dataset.trust + 1) * 100 / 3}%`;
  }));
})();
