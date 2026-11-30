/* Hero typewriter: "Websites for <business type>" */
(function () {
  'use strict';
  var el = document.getElementById('typed');
  if (!el) return;

  var words = ['restaurants', 'barbershops', 'churches', 'food trucks', 'contractors',
               'coffee shops', 'salons', 'photographers', 'non-profits', 'your business'];

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce) { el.textContent = words[0]; return; }

  var wi = 0, ci = 0, deleting = false;
  el.textContent = '';

  function step() {
    var word = words[wi];
    var delay;
    if (!deleting && ci < word.length) {
      ci++;
      delay = 60 + Math.random() * 60;
    } else if (!deleting) {
      deleting = true;
      delay = 1600;
    } else if (ci > 0) {
      ci--;
      delay = 35;
    } else {
      deleting = false;
      wi = (wi + 1) % words.length;
      delay = 300;
    }
    el.textContent = word.slice(0, ci);
    setTimeout(step, delay);
  }
  setTimeout(step, 600);

  /* pause the marquee when the tab is hidden */
  var track = document.querySelector('.marquee-track');
  document.addEventListener('visibilitychange', function () {
    if (track) track.style.animationPlayState = document.hidden ? 'paused' : 'running';
  });
})();
