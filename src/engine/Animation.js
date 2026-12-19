import { rendering } from '../config/rendering.ts';
export function setupAnimation(state) {
  const { min, sqrt, canvas, max, pollWeather, render, note } = state;
  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const ratio = min(
      min(devicePixelRatio || 1, rendering.pixelRatio) * rendering.renderScale,
      sqrt(rendering.maxPixels / (clientWidth * clientHeight)),
    );
    const width = max(1, Math.round(clientWidth * ratio));
    const height = max(1, Math.round(clientHeight * ratio));
    if (canvas.width === width && canvas.height === height) return;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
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
