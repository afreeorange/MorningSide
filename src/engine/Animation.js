import { rendering } from '../config/rendering.ts';
export function setupAnimation(state) {
  const { min, sqrt, canvas, max, pollWeather, render, note } = state;
  function resize() {
    const ratio = min(
      min(devicePixelRatio || 1, rendering.pixelRatio) * rendering.renderScale,
      sqrt(rendering.maxPixels / (innerWidth * innerHeight)),
    );
    canvas.width = max(1, Math.round(innerWidth * ratio));
    canvas.height = max(1, Math.round(innerHeight * ratio));
    state.dirty = true;
  }
  function frame(now) {
    if (state.live && !document.hidden) state.syncCampusClock();
    if (!document.hidden) pollWeather();
    if (
      !state.pending &&
      !document.hidden &&
      (state.dirty || (state.playing && now - state.last >= 1000 / rendering.fps))
    ) {
      if (state.last && state.playing) state.elapsed += min(0.11, (now - state.last) / 1000);
      state.last = now;
      render(state.elapsed);
      state.dirty = false;
      note.hidden = true;
    }
    requestAnimationFrame(frame);
  }
  Object.assign(state, { resize, frame });
}
