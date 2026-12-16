import { createState } from "./ui/Settings.js";
import { installControls } from "./ui/Controls.js";
import { createRenderer } from "./engine/Renderer.js";
import { startAnimation } from "./engine/Animation.js";
export function start() {
  const $ = (s) => document.querySelector(s),
    canvas = $("canvas"),
    note = $("#note");
  window.onerror = (msg, url, line) => {
    note.hidden = false;
    note.textContent = msg + " (" + line + ")";
  };
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) {
    note.textContent =
      "This scene needs WebGL 2. Open this file in a current version of Safari or Chrome with hardware acceleration enabled.";
    $("nav").hidden = true;
  } else {
    const state = createState();
    const renderer = createRenderer(gl, canvas, note, state);
    const controls = installControls($, canvas, note, state, renderer.capacity);
    startAnimation(canvas, state, renderer);
    return { state, controls, capacity: renderer.capacity };
  }
}
