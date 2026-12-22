// Sets up the Emscripten Module before the game script loads (kept out of the html for the Content-Security-Policy)
var statusEl = document.getElementById('status');
var canvasEl = document.getElementById('canvas');
canvasEl.addEventListener('click', function () { canvasEl.focus(); });
canvasEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });

var Module = {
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
