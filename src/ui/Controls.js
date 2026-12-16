import { min, clamp } from '../engine/math.js';
import { dark } from '../config/colors.ts';
import { rendering } from '../config/rendering.ts';
import { views } from '../config/cameras.ts';
import { daylight } from '../config/seasons.ts';
import { remember } from './Settings.js';
import { keyboard } from './Keyboard.js';
export function installControls($, canvas, note, state, capacity) {
  $('#people').max = capacity;
  let timer, drag;
  function wake() {
    document.body.classList.remove('idle');
    clearTimeout(timer);
    timer = setTimeout(() => document.body.classList.add('idle'), rendering.hideControlsMs);
  }
  function reset() {
    state.yaw = state.tilt = 0;
    state.zoom = 1;
    state.dirty = true;
  }
  function playIcon() {
    $('#run').innerHTML =
      '<svg viewBox="0 0 24 24">' +
      (state.playing
        ? '<path stroke-width="3.4" d="M8 5v14M16 5v14"/>'
        : '<path fill="currentColor" d="M6 4l13 8-13 8z"/>') +
      '</svg>';
    $('#run').setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
  }
  function view(i) {
    state.camera = i;
    $('#view span').textContent = views[i].name;
    reset();
  }
  $('#view').onclick = () => view((state.camera + 1) % views.length);
  $('#run').onclick = () => {
    state.playing = !state.playing;
    state.last = 0;
    playIcon();
  };
  function showClock() {
    const control = $('#clock'),
      [rise, set] = daylight[state.season],
      morning = state.minutes < 720;
    const label =
      (Math.floor(state.minutes / 60) % 12 || 12) +
      ':' +
      String(state.minutes % 60).padStart(2, '0') +
      (morning ? ' AM' : ' PM');
    control.value = state.minutes;
    control.setAttribute('aria-valuetext', label);
    $('#hour').textContent = label;
    const dark = state.minutes < rise - 30 || state.minutes > set + 30;
    $('.clock').setAttribute('data-dark', String(dark));
    control.style.cssText =
      '--track:linear-gradient(90deg,#394574 ' +
      (rise - 90) / 14.35 +
      '%,#ea9a6f ' +
      rise / 14.35 +
      '%,#8eb5d2 ' +
      (rise + 130) / 14.35 +
      '%,#77a7d1 ' +
      (set - 130) / 14.35 +
      '%,#ea9268 ' +
      set / 14.35 +
      '%,#394574 ' +
      (set + 90) / 14.35 +
      '%)';
    $('#light').innerHTML =
      '<svg viewBox="0 0 24 24">' +
      (dark
        ? '<path d="M21 14a9.3 9.3 0 1 1-11-11 8.4 8.4 0 0 0 11 11Z"/><path d="M17 3v5m-2.5-2.5h5"/>'
        : min(state.minutes - rise, set - state.minutes) < 85
          ? '<path d="M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 4v3M3 8l2 2M21 8l-2 2"/>'
          : '<circle cx="12" cy="12" r="4.6"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4"/>') +
      '</svg>';
  }
  function setClock(value) {
    state.minutes = clamp(5 * Math.round(value / 5), 0, 1435);
    showClock();
    remember(state);
    state.dirty = state.refresh = true;
    wake();
  }
  $('#clock').oninput = (e) => setClock(+e.target.value);
  $('#clock').onpointerup = () => $('#clock').blur();
  $('#light').onclick = () => {
    const [rise, set] = daylight[state.season];
    setClock([rise, 900, set, 1320].find((t) => t > state.minutes) ?? rise);
  };
  $('#home').onclick = reset;
  $('#full').onclick = () => {
    if (document.fullscreenElement || document.webkitFullscreenElement)
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else
      (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(
        document.documentElement,
      );
  };
  if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen)
    $('#full').style.display = 'none';
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, state.yaw, state.tilt];
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      state.yaw =
        state.camera === 2
          ? drag[2] + (drag[0] - e.clientX) * 0.006
          : clamp(drag[2] + ((drag[0] - e.clientX) * 0.00165) / state.zoom, -1.05, 1.05);
      state.tilt = clamp(drag[3] + ((e.clientY - drag[1]) * 0.0016) / state.zoom, -0.68, 0.38);
      state.dirty = true;
    }
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onwheel = (e) => {
    e.preventDefault();
    state.zoom = clamp(state.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.009 : 0.0014)), 0.72, 4.4);
    state.dirty = true;
    wake();
  };
  canvas.ondblclick = reset;
  function settings(nextSeason, count, save = true) {
    if (nextSeason !== state.season) state.refresh = true;
    state.season = nextSeason;
    state.headcount = clamp(Math.round(count), 0, capacity);
    for (let j = 0; j < 4; j++) $('#s' + j).setAttribute('aria-pressed', String(j === state.season));
    $('#people').value = state.headcount;
    $('#total').textContent = state.headcount;
    state.dirty = true;
    wake();
    showClock();
    if (save) remember(state);
  }
  for (let j = 0; j < 4; j++) $('#s' + j).onclick = () => settings(j, state.headcount);
  $('#people').oninput = (e) => settings(state.season, +e.target.value);
  $('#people').onpointerup = () => $('#people').blur();
  settings(state.season, state.headcount, false);
  document.addEventListener('pointermove', wake);
  document.addEventListener('pointerdown', wake);
  document.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('button') && e.detail)
      e.target.closest('button').blur();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    note.textContent = 'Restoring the campus…';
    note.hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  keyboard($, state, { wake, view, settings });
  playIcon();
  wake();
  return { view, settings, setClock };
}
