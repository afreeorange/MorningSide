import { sqrt, max, min } from '../engine/math.js';
import { rendering } from '../config/rendering.ts';
export function startAnimation(canvas, state, { render, ready }) {
  const loadingNote = document.getElementById('note');
  function resize() {
    let ratio = min(
      devicePixelRatio || 1,
      rendering.pixelRatio,
      sqrt(rendering.maxPixels / (innerWidth * innerHeight)),
    );
    canvas.width = max(1, Math.round(innerWidth * ratio));
    canvas.height = max(1, Math.round(innerHeight * ratio));
    state.dirty = true;
  }
  function frame(now) {
    if (
      ready() &&
      !document.hidden &&
      (state.dirty || (state.playing && now - state.last >= 1000 / rendering.fps))
    ) {
      if (state.last && state.playing) state.elapsed += min(0.11, (now - state.last) / 1000);
      state.last = now;
      render(state.elapsed);
      state.dirty = false;
      loadingNote.hidden = true;
    }
    requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => {
    state.last = 0;
    state.dirty = true;
  });
  window.onresize = resize;
  resize();
  requestAnimationFrame(frame);
}
