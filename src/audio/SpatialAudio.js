export function setupSpatialAudio(state) {
  const { $, tracks, savePrefs, clamp, activeSlots, pose, PI, abs, sin, cos, iso } = state;
  // Optional, offline Web Audio soundscape. Approximate distance and stereo angle
  // from the camera's world axes, including both sides of the walk.
  let mixer = null;
  function setupAudio() {
    const master = $('#sound'),
      volume = $('#level');
    volume.value = state.pref.level;
    master.checked = state.pref.sound === true;
    $('#channels').innerHTML = tracks
      .map((name, i) => '<label>' + name + '<input type="checkbox" role="switch" id="ch' + i + '"></label>')
      .join('');
    function setMix() {
      tracks.forEach((_, i) => {
        $('#ch' + i).checked = state.pref.channels[i];
        if (mixer)
          mixer.buses[i].gain.setTargetAtTime(state.pref.channels[i] ? 1 : 0, mixer.ctx.currentTime, 0.035);
      });
    }
    tracks.forEach(
      (_, i) =>
        ($('#ch' + i).onchange = (e) => {
          state.pref.channels[i] = e.target.checked;
          setMix();
          savePrefs();
        }),
    );
    for (const action of ['all', 'none'])
      $('#' + action).onclick = () => {
        state.pref.channels.fill(action === 'all');
        setMix();
        savePrefs();
      };
    volume.oninput = () => {
      state.pref.level = +volume.value;
      updateAudioState();
      savePrefs();
    };
    master.onchange = async () => {
      state.pref.sound = master.checked;
      savePrefs();
      try {
        if (master.checked) {
          if (!mixer) mixer = makeAudio();
          setMix();
          await mixer.ctx.resume();
        }
        updateAudioState();
      } catch {
        master.checked = false;
        state.pref.sound = false;
        savePrefs();
        $('#soundHelp').textContent = 'Audio unavailable. Allow sound in your browser and try again.';
      }
    };
    // Browsers block audio until the first user gesture.
    if (master.checked)
      for (const type of ['pointerdown', 'keydown'])
        document.addEventListener(type, master.onchange, { once: true });
    setMix();
  }
  function updateAudioState() {
    if (!mixer) return;
    const { ctx, output } = mixer,
      on = $('#sound').checked && state.playing && !document.hidden;
    clearTimeout(mixer.sleep);
    mixer.on = on;
    if (on && ctx.state === 'suspended') ctx.resume().catch(() => {});
    output.gain.setTargetAtTime(on ? state.pref.level * 0.01 : 0, ctx.currentTime, 0.06);
    if (!on)
      mixer.sleep = setTimeout(() => {
        if (!mixer.on) ctx.suspend().catch(() => {});
      }, 420);
    $('#soundHelp').textContent = !state.playing
      ? 'Press play to hear campus sounds.'
      : 'Sound follows your view, the weather and the hour.';
  }
  function makeAudio() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(),
      output = ctx.createGain();
    output.gain.value = 0;
    output.connect(ctx.destination);
    const buses = tracks.map(() => {
      const g = ctx.createGain();
      g.connect(output);
      return g;
    });
    const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate),
      samples = noise.getChannelData(0);
    for (let j = 0; j < samples.length; j++) samples[j] = Math.random() * 2 - 1;
    const R = Math.random,
      channels = [];
    function source(bus, freq = 0, q = 1) {
      const pan = ctx.createStereoPanner(),
        gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(pan);
      pan.connect(buses[bus]);
      const a = { pan, gain, bus, dest: gain };
      channels.push(a);
      if (freq) {
        const n = ctx.createBufferSource(),
          f = ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = freq;
        f.Q.value = q;
        n.buffer = noise;
        n.loop = true;
        n.connect(f);
        f.connect(gain);
        n.start(0, R() * 4);
        a.filter = f;
      }
      return a;
    }
    // Short enveloped grains for distinct syllables, steps, droplets, calls and bells.
    function grain(a, delay, len, freq, end, volume, q = 0, attack = 0.008) {
      if (!state.pref.channels[a.bus]) return;
      const at = ctx.currentTime + delay + 0.009,
        env = ctx.createGain(),
        g = env.gain;
      g.setValueAtTime(0.00001, at);
      g.linearRampToValueAtTime(volume, at + attack);
      g.exponentialRampToValueAtTime(0.00001, at + len);
      env.connect(a.dest);
      let v, node;
      if (q) {
        v = ctx.createBufferSource();
        v.buffer = noise;
        node = ctx.createBiquadFilter();
        node.type = 'bandpass';
        node.Q.value = q;
        v.connect(node);
      } else v = node = ctx.createOscillator();
      node.frequency.setValueAtTime(freq, at);
      node.frequency.exponentialRampToValueAtTime(end, at + len);
      node.connect(env);
      v.start(at, q ? R() * 2 : 0);
      v.stop(at + len + 0.01);
    }
    const foot = [source(0), source(0), source(0)],
      talk = [source(1), source(1)],
      bird = source(2);
    const water = [source(3, 1410, 0.73), source(3, 1610, 1.23)],
      wind = [source(4, 362, 0.63), source(4, 825, 0.84)];
    const rain = source(5, 3650, 0.82),
      road = [source(6, 124, 0.43), source(6, 193, 0.7)],
      bell = source(7);
    let chirp = 0,
      chime = 0,
      lastHour = '',
      lastTime = 0;
    const beats = new Map();
    function scene(t, eye, right) {
      const now = ctx.currentTime;
      if (now < lastTime + 0.075) return;
      lastTime = now;
      const d2 = (x, y, z) => (x - eye[0]) ** 2 + (y - eye[1]) ** 2 + (z - eye[2]) ** 2;
      function aim(a, x, y, z, level, radius = 17) {
        const dist = Math.sqrt(d2(x, y, z)) || 0.01;
        const p = ((x - eye[0]) * right[0] + (y - eye[1]) * right[1] + (z - eye[2]) * right[2]) / dist;
        a.pan.pan.setTargetAtTime(clamp(0.87 * p, -1, 1), now, 0.103);
        a.gain.gain.setTargetAtTime(level / (1 + (dist / radius) ** 1.68), now, 0.13);
      }
      const wx = state.conditions,
        h = state.dayState.h,
        awake = h >= 5.5 && h < 20.5;
      const near = [],
        voices = [];
      for (const id of activeSlots) {
        const i = id * 8,
          x = pose[i],
          z = pose[i + 2],
          y = pose[i + 1] + 1;
        const d = d2(x, y, z);
        if (pose[i + 6] > 0.3 && d < 910) near.push({ id, x, y, z, d, phase: Math.floor(pose[i + 5] / PI) });
        if (
          pose[i + 2048] > 0.05 ||
          (id >= 201 && id <= 209) ||
          id >= 215 ||
          (activeSlots.length > 9 && id % 6 === 0)
        )
          voices.push({ x, y, z, d });
      }
      near.sort((a, b) => a.d - b.d);
      voices.sort((a, b) => a.d - b.d);
      for (let j = 0; j < foot.length; j++) {
        const a = foot[j],
          v = near[j];
        if (!v) continue;
        const { id, x, y, z, phase } = v,
          brick = (z > 28.9 && z < 34) || (z > 6 && z < 21 && abs(x) < 17) || abs(z) < 2;
        aim(a, x, y - 0.9, z, 1, 7);
        if (beats.get(id) !== phase) {
          beats.set(id, phase);
          grain(a, 0, 0.163, brick ? 158 : 206, 80, 0.34, 1.5);
          grain(a, 0.023, 0.14, brick ? 790 : 1700, 385, 0.085, 1.28);
          if (state.snow > 0.22) grain(a, 0.015, 0.25, 2200, 670, 0.079, 1.5);
        }
      }
      for (let j = 0; j < 2; j++) {
        const a = talk[j],
          v = voices[j];
        if (!v) {
          a.gain.gain.setTargetAtTime(0, now, 0.1);
          continue;
        }
        aim(a, v.x, v.y, v.z, 0.64, 17);
        if (!a.until || now > a.until) {
          a.until = now + 1 + R() * 2.8;
          for (let k = 0; k < 3 + R() * 4; k++) {
            const f = (j ? 162 : 106) + R() * 46,
              l = 0.149 + R() * 0.125,
              b = k * 0.148;
            for (const n of [1, 2, 3, 4, 6, 9])
              grain(
                a,
                b,
                l,
                n * f,
                n * f * (k > 3 ? 0.75 : 1.14),
                0.016 / (n === 1 ? 1.3 : n < 4 ? 1 : 2.6),
                0,
                0.045,
              );
            grain(a, b, l, 620 + R() * 640, 412, 0.069, 4, 0.046);
          }
        }
      }
      if (now > chirp && awake && !wx.rain && !wx.snow && state.pref.channels[2]) {
        chirp = now + (state.season === 3 ? 14 : 4) + R() * 8;
        const s = R() < 0.5 ? -1 : 1;
        aim(bird, eye[0] + s * 10, 4, eye[2] + R() * 17 - 9, 0.67, 27);
        for (let j = 0; j < 2 + R() * 3; j++)
          grain(bird, j * 0.185, 0.176, 2430 + R() * 650, 4610 - R() * 2560, 0.033, 0, 0.029);
      }
      for (let j = 0; j < 2; j++) {
        const k = 2 * j - 1,
          w = water[j],
          breeze = wind[j],
          city = road[j];
        aim(w, k * 17.5, -1, 14.4, state.season === 3 || wx.snow ? 0 : 0.066, 12);
        if (state.season !== 3 && !wx.snow && R() < 0.44)
          grain(w, R() * 0.09, 0.089, 610 + R() * 668, 1980, 0.143);
        const gust = 0.69 + 0.25 * sin(t * 0.81 + j * 3) + 0.15 * sin(t * 0.38 + j);
        aim(breeze, eye[0] + k * 9, 5, eye[2] - 7, (0.056 + 0.13 * wx.wind) * gust, 28);
        breeze.filter.frequency.setTargetAtTime(291 + 458 * gust + 163 * j, now, 0.34);
        const pass = sin(t * 0.39 + j * 3);
        aim(city, k * 104, 1, 38 + pass * 32, (awake ? 0.224 : 0.1) * (0.78 + 0.21 * cos(t * 0.78 + j)), 74);
        city.filter.frequency.setTargetAtTime(137 + pass * 39 + 22 * j, now, 0.31);
      }
      const walker = near[0];
      aim(
        rain,
        walker?.x ?? eye[0],
        walker ? walker.y + 1 : eye[1] + 1,
        walker?.z ?? eye[2],
        wx.rain ? 0.056 : 0,
        32,
      );
      if (wx.rain && walker)
        for (let j = 0; j < 3; j++) grain(rain, R() * 0.104, 0.056, 450 + R() * 2030, 420, 0.421, 3, 0.001);
      aim(bell, 65.5, 11, -41.68, 0.86, 123);
      const hour = iso(state.calendarDate) + '/' + Math.floor(h);
      if (
        h >= 8 &&
        h < 21 &&
        state.pref.channels[7] &&
        (now >= chime || (state.minutes % 60 === 0 && lastHour !== hour))
      ) {
        lastHour = hour;
        chime = now + 135 + R() * 58;
        const notes = state.minutes % 60 === 0 ? [392, 329.63, 293.66, 196] : [329.63, 293.66];
        notes.forEach((f, j) =>
          [0.501, 1, 1.193, 2, 2.753, 3.02, 4.1].forEach((n, k) => {
            grain(
              bell,
              0.32 + j * 0.97,
              7.5 - 0.68 * k,
              f * n,
              f * n * 0.999,
              [0.051, 0.087, 0.027, 0.038, 0.016, 0.009, 0.006][k],
              0,
              0.016,
            );
          }),
        );
      }
    }
    return { ctx, buses, output, scene, on: false };
  }
  function spatial(t, eye, r) {
    if (mixer?.on && mixer.ctx.state === 'running') mixer.scene(t, eye, r);
  }

  Object.assign(state, { setupAudio, updateAudioState, spatial });
}
