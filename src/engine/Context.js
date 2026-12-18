export function setupContext(state) {
  const $ = (s) => document.querySelector(s),
    canvas = $('canvas'),
    note = $('#note');
  window.onerror = (msg, url, line) => {
    note.hidden = false;
    note.textContent = msg + ' (' + line + ')';
  };
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) {
    note.textContent =
      'This scene needs WebGL 2. Open this file in a current version of Safari or Chrome with hardware acceleration enabled.';
    $('nav').hidden = true;
    return;
  }

  // Query the canvas before any offscreen shadow framebuffers are bound.
  Object.assign(state, { $, canvas, note, gl, samples: gl.getParameter(gl.SAMPLES) });
}
