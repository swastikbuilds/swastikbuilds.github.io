'use strict';
// Instagram opens my page in its own small browser. Nobody is signed in there and no file can be saved, so from there a tap opens my apps in the phone's real browser, and GitHub in its app.
// shortcut: the iPhone line is Instagram's own command and not documented. If it stops working, the link opens inside Instagram after 2.5 seconds, as it would without this file
if (/Instagram/.test(navigator.userAgent)) document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="https:"]'); if (!a || a.host === location.host) return;
  const to = a.href, at = Date.now(); a.href = /Android/.test(navigator.userAgent) ? `intent${to.slice(5)}#Intent;scheme=https;end` : 'instagram://extbrowser/?url=' + encodeURIComponent(to);   // it has to be the link itself: a jump made by a script gets ignored
  setTimeout(() => { a.href = to; });
  const stay = setTimeout(() => { if (!document.hidden && Date.now() - at < 3500) location.href = to; }, 2500);   // later than 3.5 seconds: the phone had put this page to sleep, so the other browser did open
  addEventListener('visibilitychange', () => clearTimeout(stay), { once: true });
}, true);
