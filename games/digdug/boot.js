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
