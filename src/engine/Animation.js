import { rendering } from '../config/rendering.ts';
export function setupAnimation(state) {
  const { min, sqrt, canvas, max, pollWeather, render, note } = state;
  let saving = false;
  let stopped = false;
  function setWallpaperPower(visible, saver) {
    const resume = state.wallpaperHidden && visible;
    state.wallpaperHidden = !visible;
    saving = saver;
    state.updateAudioState();
    if (!visible) return;
    resize();
    if (resume) {
      state.last = 0;
      state.dirty = true;
      if (state.live) state.syncCampusClock(true);
    }
    if (stopped) {
      stopped = false;
      requestAnimationFrame(frame);
    }
  }
  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight || state.wallpaperHidden) return;
    const ratio =
      min(
        min(devicePixelRatio || 1, rendering.pixelRatio) * rendering.renderScale,
        sqrt(rendering.maxPixels / (clientWidth * clientHeight)),
      ) * (saving ? 0.75 : 1);
    const width = max(1, Math.round(clientWidth * ratio));
    const height = max(1, Math.round(clientHeight * ratio));
    if (canvas.width === width && canvas.height === height) return;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    state.dirty = true;
  }
  function frame(now) {
    if (state.wallpaperHidden) {
      stopped = true;
      return;
    }
    if (state.live && !document.hidden) state.syncCampusClock();
    if (!document.hidden) pollWeather();
    if (
      !state.pending &&
      !document.hidden &&
      (state.dirty || (state.playing && now - state.last >= 1000 / (saving ? 15 : rendering.fps)))
    ) {
      if (state.last && state.playing) state.elapsed += min(0.11, (now - state.last) / 1000);
      state.last = now;
      render(state.elapsed);
      state.dirty = false;
      note.hidden = true;
    }
    requestAnimationFrame(frame);
  }
  Object.assign(state, { resize, frame, setWallpaperPower });
}
