/* Shared header clock: live Wilmington time, e.g. "9:41 AM EST" */
(function () {
  'use strict';
  var els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;

  function now() {
    try {
      return new Date().toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short'
      });
    } catch (e) { return ''; }
  }
  function tick() {
    var t = now();
    els.forEach(function (el) { el.textContent = t; });
  }
  tick();
  setInterval(tick, 15000);
})();
