// Counts how often a browser game is really played (GoatCounter, no cookies).
//   <game>-started       first key press, click, or touch once the game has loaded
//   <game>-played-1-min  a full minute with the tab visible after that
(function () {
  var game = location.pathname.split('/').filter(function (p) { return p && p !== 'index.html'; }).pop();
  var statusEl = document.getElementById('status');
  var started = false;
  var seconds = 0;

  function count(what) {
    if (window.goatcounter && window.goatcounter.count)
      window.goatcounter.count({ path: game + '-' + what, title: document.title, event: true });
  }

  function onInput(e) {
    // boot.js empties the status text when the game is ready
    if (started || (statusEl && statusEl.textContent !== '')) return;
    if (e.target.closest && e.target.closest('header')) return; // back link and fullscreen button
    started = true;
    count('started');

    var timer = setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      if (++seconds < 60) return;
      clearInterval(timer);
      count('played-1-min');
    }, 1000);
  }

  ['keydown', 'pointerdown', 'touchstart'].forEach(function (type) {
    window.addEventListener(type, onInput, { capture: true, passive: true });
  });
})();
