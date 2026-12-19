import { rendering } from '../config/rendering.ts';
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
  if ($('#weather input[value="live"]').disabled) state.pref.weather = 'typical';
  let timer;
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
    $('#run .icon').className = state.playing ? 'icon icon-pause' : 'icon icon-play';
    $('#run').setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
  }
  // The menu defines the public views. Camera IDs are stable, sparse and out of order.
  const chooser = $('#chooseView');
  const viewIds = Array.from(chooser.options, (option) => Number(option.value));
  $('#plan').onclick = (e) => {
    const target = e.target.closest('[data-view]');
    if (target) {
      view(+target.dataset.view);
      wake();
    }
  };
  chooser.onchange = (e) => {
    view(+e.target.value);
    e.target.blur();
    wake();
  };
  function view(i) {
    if (!viewIds.includes(i)) return;
    chooser.value = String(i);
    state.refresh = true;
    state.camera = i;
    state.pref.camera = i;
    savePrefs();
    state.reverse = i === 1 || i === 3;
    $('#view span').textContent = chooser.selectedOptions[0].label;
    reset();
    synchronize();
  }

  $('#view').onclick = () => view(viewIds[(chooser.selectedIndex + 1) % viewIds.length]);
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
      $('#weather').elements.mode.value = state.pref.weather;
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
    document.body.toggleAttribute('data-night', dark);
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
  const pointers = new Map();
  let drag, pinchDistance, pinchZoom;
  function distance() {
    const [a, b] = pointers.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  function setZoom(value) {
    state.zoom = clamp(value, 0.72, 4.4);
    state.dirty = true;
  }
  // Anchor each gesture to the current camera when fingers join or leave.
  function anchorGesture() {
    if (pointers.size === 2) {
      pinchDistance = distance();
      pinchZoom = state.zoom;
    } else if (pointers.size === 1) {
      const [point] = pointers.values();
      drag = { x: point.clientX, y: point.clientY, yaw: state.yaw, tilt: state.tilt };
    }
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    anchorGesture();
  };
  canvas.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, e);
    if (pointers.size === 2) {
      if (pinchDistance) setZoom((pinchZoom * distance()) / pinchDistance);
      else anchorGesture();
    } else if (pointers.size === 1) {
      const dx = drag.x - e.clientX;
      state.yaw =
        state.camera === 2
          ? drag.yaw + dx * 0.006
          : clamp(drag.yaw + (dx * 0.00165) / state.zoom, -1.05, 1.05);
      state.tilt = clamp(drag.tilt + ((e.clientY - drag.y) * 0.0016) / state.zoom, -0.68, 0.38);
      state.dirty = true;
    }
  };
  function endPointer(e) {
    if (pointers.delete(e.pointerId)) anchorGesture();
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = endPointer;
  canvas.onwheel = (e) => {
    e.preventDefault();
    setZoom(state.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.009 : 0.0014)));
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
  const gear = $('#gear');
  const fan = $('#fan');
  const drawer = $('#drawer');
  const mobile = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 500px)');
  const triggers = [...document.querySelectorAll('[data-panel]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeMenu, transition;
  function syncFan() {
    const expanded = gear.getAttribute('aria-expanded') === 'true';
    fan.inert = !expanded || (mobile.matches && !!activeMenu);
    document.body.classList.toggle('open', expanded);
  }
  function setExpanded(expanded) {
    if (!expanded) closeMenu();
    gear.setAttribute('aria-expanded', String(expanded));
    gear.setAttribute('aria-label', expanded ? 'Close settings' : 'Settings');
    gear.title = expanded ? '' : 'Settings (' + gear.getAttribute('aria-keyshortcuts') + ')';
    syncFan();
    wake();
  }
  gear.onclick = () => setExpanded(gear.getAttribute('aria-expanded') !== 'true');
  mobile.addEventListener('change', syncFan);
  function closeMenu(restoreFocus = false) {
    if (!activeMenu) return;
    transition?.cancel();
    activeMenu.setAttribute('aria-expanded', 'false');
    const previous = activeMenu;
    activeMenu = null;
    drawer.inert = true;
    syncFan();
    if (restoreFocus) previous.focus({ preventScroll: true });
    if (reducedMotion.matches) drawer.hidden = true;
    else {
      transition = drawer.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(8px)' }], {
        duration: 145,
        easing: 'ease-in',
      });
      transition.onfinish = () => {
        if (!activeMenu) drawer.hidden = true;
      };
    }
    wake();
  }
  function openMenu(button) {
    if (activeMenu === button) return closeMenu(true);
    const previous = activeMenu;
    const height = drawer.getBoundingClientRect().height;
    transition?.cancel();
    activeMenu = button;
    drawer.hidden = drawer.inert = false;
    syncFan();
    for (const trigger of triggers) {
      trigger.setAttribute('aria-expanded', String(trigger === button));
      $('#' + trigger.dataset.panel + 'Pane').hidden = trigger !== button;
    }
    $('#drawerTitle').textContent = button.textContent.trim();
    const pane = $('#' + button.dataset.panel + 'Pane');
    pane.scrollTop = 0;
    if (!reducedMotion.matches) {
      const from = previous
        ? { height: height + 'px' }
        : { opacity: 0, transform: 'translateY(12px) scale(.98)' };
      transition = drawer.animate(
        [from, { height: drawer.offsetHeight + 'px', opacity: 1, transform: 'none' }],
        {
          duration: 240,
          easing: 'cubic-bezier(.2,.8,.25,1)',
        },
      );
      const direction = triggers.indexOf(button) < triggers.indexOf(previous) ? -1 : 1;
      pane.animate(
        [
          { opacity: 0, transform: 'translateX(' + direction * 12 + 'px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 220, easing: 'ease-out' },
      );
    }
    wake();
  }
  for (const trigger of triggers) {
    trigger.onclick = (event) => {
      openMenu(trigger);
      if (activeMenu && (!event.detail || mobile.matches)) $('#close').focus({ preventScroll: true });
    };
  }
  $('#close').onclick = () => closeMenu(true);
  $('#reset').onclick = () => {
    try {
      localStorage.removeItem('columbia.campus.v2');
      localStorage.removeItem('lowsteps.felt.v1');
    } catch {}
    location.reload();
  };
  document.addEventListener('pointerdown', (e) => {
    if (document.body.classList.contains('open') && !e.target.closest('#drawer, .settings'))
      setExpanded(false);
  });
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
  $('#weather').elements.mode.value = state.pref.weather;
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
  // Keep each hover hint and its keyboard action on the same binding.
  const shortcuts = new Map();
  function bind(control, key, { label, action = () => control.click(), panel = '' } = {}) {
    const target = control.closest('label') || control;
    const hint = label || control.getAttribute('aria-label') || target.textContent.trim();
    target.title = hint + ' (' + key.replace('+', ' + ') + ')';
    control.setAttribute('aria-keyshortcuts', key);
    shortcuts.set(panel + ':' + key, action);
  }
  bind(gear, 'M');
  const panelKeys = {
    about: 'Shift+I',
    sound: 'Shift+S',
    crowds: 'Shift+P',
    time: 'Shift+T',
    weather: 'Y',
    season: 'Shift+C',
  };
  for (const button of triggers) {
    bind(button, panelKeys[button.dataset.panel], {
      action: () => {
        if (gear.getAttribute('aria-expanded') !== 'true') setExpanded(true);
        button.click();
      },
    });
  }
  bind($('#view'), 'V', { label: 'Next view' });
  bind(chooser, 'O', {
    action: () => {
      setExpanded(false);
      chooser.focus();
      chooser.showPicker?.();
    },
  });
  bind($('#run'), 'Space', { label: 'Pause or play' });
  bind($('#home'), 'R');
  bind($('#full'), 'F');
  bind($('#light'), 'L', { label: 'Sunrise / Afternoon / Sunset / Night' });
  bind($('#now'), 'N', { label: 'Resume New York time and season' });
  for (let i = 0; i < 4; i++) bind($('#s' + i), String(i + 1));

  function panelAction(panel, control, key) {
    bind(control, key, { panel });
  }
  document.querySelectorAll('#weather input').forEach((radio, i) => {
    panelAction('weather', radio, '567890'[i]);
  });
  panelAction('sound', $('#sound'), 'X');
  panelAction('sound', $('#all'), 'Shift+A');
  panelAction('sound', $('#none'), 'Shift+N');
  document.querySelectorAll('#channels input').forEach((input, i) => {
    panelAction('sound', input, 'Shift+' + (i + 1));
  });
  panelAction('about', $('#schedule'), 'Shift+F');
  panelAction('about', $('#fauna'), 'Shift+A');
  panelAction('about', $('#reset'), 'Shift+Delete');
  $('#people').title = 'People (− / +)';

  window.onkeydown = (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('open')) {
      if (activeMenu) closeMenu(true);
      else {
        setExpanded(false);
        gear.focus({ preventScroll: true });
      }
      return;
    }
    if (e.defaultPrevented || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (
      (e.target === $('#people') || !e.target.closest?.('input, textarea, select, [contenteditable]')) &&
      ['-', '_', '+', '='].includes(e.key)
    ) {
      e.preventDefault();
      setCrowd(state.dayState.current + (['-', '_'].includes(e.key) ? -10 : 10));
      return;
    }
    if (
      e.target.isContentEditable ||
      e.target.matches?.('select, textarea, input:not([type=checkbox],[type=radio])')
    )
      return;
    if (e.key === ' ' && e.target.closest?.('button, input')) return;
    wake();
    const key = /^Digit[0-9]$/.test(e.code)
      ? e.code.slice(-1)
      : e.key === ' '
        ? 'Space'
        : e.key.length === 1
          ? e.key.toUpperCase()
          : e.key;
    const combo = (e.shiftKey ? 'Shift+' : '') + key;
    const action =
      shortcuts.get((activeMenu?.dataset.panel || '') + ':' + combo) || shortcuts.get(':' + combo);
    if (action) {
      e.preventDefault();
      if (!e.repeat) action();
      return;
    }
    if (e.target.closest?.('#drawer')) return;
    const shortcut = {
      k: 17,
      i: 18,
      j: 19,
      u: 20,
      c: 12,
      g: 13,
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
  view(viewIds.includes(saved) ? saved : cameraOptions.initialView);
  // Mobile viewport units can settle after the window resize event.
  new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);
  resize();
  state.playing = state.pref.playing !== false;
  playIcon();
  wake();
  requestAnimationFrame(frame);
  Object.assign(state, { view, syncCampusClock, setCrowd });
}
