// Sets up the Emscripten Module before the game script loads (kept out of the html for the Content-Security-Policy)
var statusEl = document.getElementById('status');
var canvasEl = document.getElementById('canvas');
canvasEl.addEventListener('click', function () { canvasEl.focus(); });
canvasEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });

// A phone or tablet: the game fills the screen and the engine draws a joystick and buttons (TouchControls).
// ?touch in the address shows them on a PC too (the mouse is the finger), ?touch=0 hides them.
var touchParam = new URLSearchParams(location.search).get('touch');
var touchControls = touchParam !== null ? touchParam !== '0'
  : navigator.maxTouchPoints > 0 && matchMedia('(hover: none) and (pointer: coarse)').matches;
if (touchControls) document.documentElement.classList.add('touch');

// Fullscreen: the button, F11 or Alt+Enter; Esc leaves it. The whole page goes fullscreen and game.css hides
// everything but the game. An iPhone can't do this, so the button stays hidden there.
var fullscreenEl = document.getElementById('fullscreen');
function toggleFullscreen() {
  var change = document.fullscreenElement ? document.exitFullscreen()
    : document.documentElement.requestFullscreen({ navigationUI: 'hide' });
  change.catch(function (err) { console.warn('Could not switch fullscreen:', err); });
  canvasEl.focus(); // otherwise Enter would press the button again
}
if (document.fullscreenEnabled) {
  if (fullscreenEl) {
    fullscreenEl.hidden = false;
    fullscreenEl.addEventListener('click', toggleFullscreen);
  }
  // Before the game sees the key, because SDL keeps every key from the browser
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'F11' && !(e.key === 'Enter' && e.altKey)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) toggleFullscreen();
  }, true);
}

var Module = {
  touchControls: touchControls,
  canvas: canvasEl,
  print: function (text) { console.log(text); },
  printErr: function (text) { console.warn(text); },
  setStatus: function (text) { statusEl.textContent = text; },
  monitorRunDependencies: function (left) { if (left === 0) statusEl.textContent = ''; },
  onRuntimeInitialized: function () { statusEl.textContent = ''; canvasEl.focus(); }
};

window.addEventListener('error', function () {
  statusEl.textContent = 'Something went wrong – see the browser console (F12).';
});
