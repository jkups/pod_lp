// Microsoft Clarity. Visitors from the EEA, UK and Switzerland must accept it in the
// consent banner first; anyone can turn it off with "Cookie settings".
(() => {
  // The choice is kept in a cookie on odarun.com, so app.odarun.com can read it too
  const KEY = 'analytics_consent'; // 'granted' or 'denied'
  const MAX_AGE = 60 * 60 * 24 * 400; // 400 days, the longest browsers allow

  const read = () => document.cookie.match(new RegExp(`(?:^|; )${KEY}=(granted|denied)`))?.[1] ?? null;
  const save = (value) => {
    const shared = /(^|\.)odarun\.com$/.test(location.hostname) ? '; Domain=odarun.com' : ''; // host-only on localhost
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${KEY}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${shared}${secure}`;
  };

  const load = () => {
    if (window.clarity) return;
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "usz5tv862j");
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  };

  // Only the EEA, UK and Switzerland are asked. The app knows the visitor's
  // country; this static site does not. Any doubt means ask.
  const consentRequired = async () => {
    try {
      const response = await fetch('https://app.odarun.com/api/v0.1/consent-region');
      return !response.ok || (await response.json()).required !== false;
    } catch {
      return true;
    }
  };

  if (read() === 'granted') load();

  document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('consent');
    banner.hidden = true;
    if (read() === null) {
      consentRequired().then((required) => {
        if (read() !== null) return; // answered through "Cookie settings" meanwhile
        if (required) banner.hidden = false;
        else load();
      });
    }

    const choose = (value) => {
      save(value);
      banner.hidden = true;
      if (value === 'granted') load();
      else if (window.clarity) {
        // Withdrawn: clear Clarity's cookies, then reload so it stops recording
        window.clarity('consent', false);
        location.reload();
      }
    };

    document.getElementById('consent-accept').addEventListener('click', () => choose('granted'));
    document.getElementById('consent-reject').addEventListener('click', () => choose('denied'));
    document.getElementById('consent-settings').addEventListener('click', () => { banner.hidden = false; });
  });
})();
