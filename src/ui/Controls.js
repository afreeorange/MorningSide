import { rendering } from '../config/rendering.ts';
import { viewNames } from '../config/cameras.ts';
import { cameraOptions } from '../config/cameras.ts';
export function setupControls(state) {
  const {
    $,
    synchronize,
    updateAudioState,
    campusTime,
    campusDaylight,
    sunTimes,
    min,
    clamp,
    canvas,
    savePrefs,
    iso,
    setupAudio,
    note,
    resize,
    frame,
  } = state;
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
  $('#plan').onclick = (e) => {
    const target = e.target.closest('[data-view]');
    if (target) {
      view(+target.dataset.view);
      wake();
    }
  };
  $('#chooseView').onchange = (e) => {
    view(+e.target.value);
    e.target.blur();
    wake();
  };
  function view(i) {
    $('#chooseView').value = String(i);
    state.refresh = true;
    state.camera = i;
    state.pref.camera = i;
    savePrefs();
    state.reverse = i === 1 || i === 3;
    $('#view span').textContent = viewNames[i];
    reset();
    synchronize();
  }

  $('#view').onclick = () => view((state.camera + 1) % viewNames.length);
  $('#run').onclick = () => {
    state.playing = !state.playing;
    state.pref.playing = state.playing;
    savePrefs();
    state.last = 0;
    playIcon();
  };
  $('#run').addEventListener('click', updateAudioState);
  document.addEventListener('visibilitychange', updateAudioState);
  function remember() {
    try {
      localStorage.setItem('lowsteps.felt.v1', JSON.stringify({ count: state.manualCount }));
    } catch {}
  }
  function followCampus(enabled) {
    state.live = enabled;
    const button = $('#now');
    const hint = enabled ? 'Following New York time and season' : 'Resume current New York time and season';
    button.setAttribute('data-live', String(enabled));
    button.title = hint + ' (N)';
    button.setAttribute('aria-label', 'Now, ' + hint.toLowerCase());
  }
  function syncCampusClock(force = false) {
    if (!state.live) return;
    const stamp = Date.now(),
      tick = Math.floor(stamp / 60000);
    if (!force && tick === state.lastCampusMinute) return;
    state.lastCampusMinute = tick;
    const current = campusTime(stamp);
    const date = current.year * 10000 + current.month * 100 + current.day;
    if (!state.liveDay || state.liveDay.date !== date)
      state.liveDay = { date, season: current.season, sun: campusDaylight(current) };
    state.minutes = current.minutes;
    state.season = current.season;
    state.calendarDate = current;
    showSeason();
    showClock();
    synchronize();
    state.dirty = state.refresh = true;
  }
  function goLive() {
    if (state.initialized) {
      $('#weather').value = state.pref.weather;
      state.wxRequested = 0;
    }
    followCampus(true);
    syncCampusClock(true);
    wake();
  }
  $('#now').onclick = goLive;
  function showSeason() {
    for (let j = 0; j < 4; j++) $('#s' + j).setAttribute('aria-pressed', String(j === state.season));
  }
  function chooseSeason(next) {
    followCampus(false);
    state.season = next;
    if (next !== state.calendarDate.season) {
      state.calendarDate = {
        year: state.calendarDate.year,
        season: next,
        month: [4, 7, 10, 1][next],
        day: [21, 15, 14, 26][next],
      };
    }
    synchronize();
    showSeason();
    showClock();
    state.dirty = state.refresh = true;
    wake();
  }
  function showClock() {
    const control = $('#clock'),
      [rise, set] = sunTimes(),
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
      (rise - 90) / 14.39 +
      '%,#ea9a6f ' +
      rise / 14.39 +
      '%,#8eb5d2 ' +
      (rise + 130) / 14.39 +
      '%,#77a7d1 ' +
      (set - 130) / 14.39 +
      '%,#ea9268 ' +
      set / 14.39 +
      '%,#394574 ' +
      (set + 90) / 14.39 +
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
    followCampus(false);
    state.minutes = clamp(Math.round(value), 0, 1439);
    showClock();
    state.dirty = state.refresh = true;
    wake();
    synchronize();
  }
  $('#clock').oninput = (e) => setClock(+e.target.value);
  $('#clock').onpointerup = () => $('#clock').blur();
  $('#light').onclick = () => {
    const [rise, set] = sunTimes();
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
  function setCrowd(count, save = true) {
    state.manualCount = clamp(Math.round(count), 0, 200);
    if (save) {
      state.pref.auto = false;
      $('#schedule').checked = false;
      remember();
      savePrefs();
    }
    synchronize();
    wake();
  }

  for (let j = 0; j < 4; j++) $('#s' + j).onclick = () => chooseSeason(j);
  $('#people').oninput = (e) => setCrowd(+e.target.value);
  $('#people').onpointerup = () => $('#people').blur();
  function drawer(show) {
    $('#drawer').hidden = !show;
    $('#options').setAttribute('aria-expanded', String(show));
    document.body.classList.toggle('open', show);
    wake();
  }
  $('#options').onclick = () => drawer($('#drawer').hidden);
  $('#close').onclick = () => drawer(false);
  $('#reset').onclick = () => {
    try {
      localStorage.removeItem('columbia.campus.v2');
      localStorage.removeItem('lowsteps.felt.v1');
    } catch {}
    location.reload();
  };
  canvas.addEventListener('pointerdown', () => drawer(false));
  for (const tab of ['scene', 'sound'])
    $('#' + tab + 'Tab').onclick = () => {
      for (const x of ['scene', 'sound']) {
        $('#' + x + 'Pane').hidden = x !== tab;
        $('#' + x + 'Tab').setAttribute('aria-pressed', String(x === tab));
      }
    };
  $('#date').onchange = (e) => {
    const v = e.target.value;
    if (!v || !e.target.validity.valid) {
      e.target.value = iso(state.calendarDate);
      return;
    }
    const [year, month, day] = v.split('-').map(Number);
    followCampus(false);
    state.season = (Math.floor(month / 3) + 3) % 4;
    state.calendarDate = { year, month, day, season: state.season };
    showSeason();
    showClock();
    synchronize();
  };
  $('#weather').value = state.pref.weather;
  $('#weather').onchange = (e) => {
    if (['live', 'typical'].includes(e.target.value)) {
      state.pref.weather = e.target.value;
      savePrefs();
    }
    if (e.target.value === 'live') {
      state.wxRequested = 0;
      goLive();
    } else {
      if (e.target.value !== 'typical') followCampus(false);
      synchronize();
    }
  };
  for (const [name, key] of [
    ['schedule', 'auto'],
    ['fauna', 'fauna'],
    ['details', 'details'],
  ]) {
    const el = $('#' + name);
    el.checked = state.pref[key];
    el.onchange = () => {
      if (key === 'auto' && !el.checked) {
        state.manualCount = state.dayState.current;
        remember();
      }
      state.pref[key] = el.checked;
      savePrefs();
      synchronize();
    };
  }
  setupAudio();
  state.initialized = true;

  goLive();
  window.onkeydown = (e) => {
    if (e.key === 'Escape' && !$('#drawer').hidden) {
      drawer(false);
      $('#options').focus();
      return;
    }
    if (e.target.closest?.('#drawer')) return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'SELECT') return;
    wake();
    const shortcut = {
      k: 17,
      i: 18,
      j: 19,
      u: 20,
      c: 12,
      g: 13,
      m: 14,
      s: 15,
      p: 16,
      d: 5,
      b: 6,
      t: 7,
      w: e.shiftKey ? 10 : 8,
      e: e.shiftKey ? 11 : 9,
    }[e.key.toLowerCase()];
    if (shortcut !== undefined) {
      view(shortcut);
      return;
    }
    if (e.key.toLowerCase() === 'a') {
      view(2);
      return;
    }
    if (['1', '2', '3', '4'].includes(e.key)) {
      chooseSeason(+e.key - 1);
      return;
    }
    if (['-', '_', '+', '='].includes(e.key)) {
      setCrowd(state.dayState.current + (['-', '_'].includes(e.key) ? -10 : 10));
      return;
    }
    if (e.target.tagName === 'BUTTON' && e.key === ' ') return;
    let id = { v: 'view', n: 'now', ' ': 'run', l: 'light', f: 'full', r: 'home' }[e.key.toLowerCase()];
    if (id && !e.repeat) {
      e.preventDefault();
      $('#' + id).click();
    }
  };
  document.addEventListener('pointermove', wake);
  document.addEventListener('pointerdown', wake);
  document.addEventListener('click', (e) => {
    if (e.target.closest('button') && e.detail) e.target.closest('button').blur();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    note.textContent = 'Restoring the campus…';
    note.hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  function resumeCampus() {
    state.last = 0;
    state.dirty = true;
    if (!document.hidden) syncCampusClock(true);
  }
  document.addEventListener('visibilitychange', resumeCampus);
  window.addEventListener('pageshow', resumeCampus);
  window.addEventListener('focus', resumeCampus);
  const saved = state.pref.camera;
  const first =
    Number.isInteger(saved) && saved >= 0 && saved < viewNames.length ? saved : cameraOptions.initialView;
  if (first !== 0) view(first);
  window.onresize = resize;
  resize();
  state.playing = state.pref.playing !== false;
  playIcon();
  wake();
  requestAnimationFrame(frame);
  Object.assign(state, { view, syncCampusClock, setCrowd });
}
