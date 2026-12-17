export function setupAnimals(state) {
  const {
    gl,
    oval,
    pose,
    sin,
    cos,
    abs,
    tube,
    sides,
    max,
    add,
    mul,
    PI,
    activeSlots,
    min,
    smoothRange,
    wrap,
    clamp,
    ground,
    people,
    point,
    up,
  } = state;
  // Small animated foreground objects use one streaming vertex buffer.
  const movingVAO = gl.createVertexArray(),
    stream = gl.createBuffer(),
    prints = [],
    steps = new Map();
  state.data = new Float32Array(11 * 85000);
  gl.bindVertexArray(movingVAO);
  gl.bindBuffer(34962, stream);
  [3, 3, 3, 1, 1].forEach((n, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, n, 5126, false, 44, [0, 12, 24, 36, 40][i]);
  });
  const critters = { vao: movingVAO, stream: true, count: 0 };
  function puff(x, y, z, w, h, l, c, n = 7) {
    oval(x, y, z, w, h, l, c, n, 18, 5);
  }
  function resetLocal() {
    state.turn = 0;
    state.scale = 1;
    state.off = [0, 0, 0];
    state.part = 0;
  }
  function dog(t, id, pace, sniff, husky) {
    const q = id * 8,
      x = pose[q],
      z = pose[q + 2],
      a = pose[q + 3],
      base = pose[q + 1] - 0.008;
    const reach = 0.94 + 0.26 * sniff,
      k = sin(a),
      m = cos(a),
      X = x + k * reach + 0.306 * m,
      Z = z + m * reach - 0.306 * k;
    const fur = husky ? 0x6c7887 : 0xbd7442,
      light = 0xfff0d8,
      ink = 0x282332;
    state.off = [X, base, Z];
    state.turn = a + 0.26 * sniff * sin(t * 4);
    state.scale = husky ? 1.04 : 0.83;
    const bob = 0.028 * pace * abs(sin(t * 6.5)),
      h = 0.445 + bob;
    puff(0, h, -0.046, 0.192, 0.191, 0.379, fur, 11);
    puff(0, h - 0.048, 0.094, 0.183, 0.17, 0.266, light, 9);
    const y = 0.706 - 0.475 * sniff + bob,
      front = 0.276 + 0.159 * sniff;
    tube([0, h, 0.126], [0, y, front], 0.161, 0.157, fur, 9, 18);
    puff(0, y, front, 0.227, 0.216, 0.213, fur, 11);
    puff(0, y - 0.074, front + 0.151, 0.161, 0.13, 0.133, light, 10);
    puff(0, y - 0.039, front + 0.277, 0.064, 0.044, 0.035, ink);
    for (const u of sides) {
      puff(0.1 * u, y + 0.024, front + 0.161, 0.081, 0.106, 0.049, light);
      puff(0.102 * u, y + 0.025, front + 0.199, 0.032, 0.04, 0.028, ink);
      puff(0.099 * u, y + 0.037, front + 0.224, 0.01, 0.012, 0.009, 0xffffff);
      if (husky) {
        tube(
          [u * 0.125, y + 0.109, front - 0.036],
          [u * 0.171, y + 0.32, front - 0.031],
          0.103,
          0.015,
          fur,
          8,
          18,
        );
        tube(
          [u * 0.125, y + 0.131, front + 0.018],
          [u * 0.17, y + 0.277, front + 0.011],
          0.057,
          0.006,
          0xc58072,
          6,
          18,
        );
      } else puff(0.198 * u, y - 0.018, front - 0.013, 0.069, 0.178, 0.104, 0x7c4131);
      for (const v of sides) {
        const step = u * v * sin(t * 6.5) * pace,
          b = 0.087 + 0.069 * max(step, 0),
          toe = 0.199 * v + 0.105 * step;
        tube([0.109 * u, h, 0.2 * v - 0.047], [0.114 * u, b, toe], 0.097, 0.049, v > 0 ? light : fur, 7, 18);
        puff(0.114 * u, b - 0.024, toe + 0.026, 0.073, 0.056, 0.101, light);
      }
    }
    const tail = (i) => [0.132 * sin(7.5 * t) * i, 0.49 + 0.36 * sin(i * 2.2), -0.341 - 0.205 * sin(3.8 * i)];
    for (let i = 0; i < 7; i++)
      tube(tail(i / 7), tail((i + 1) / 7), 0.076, 0.083, i >= 5 ? light : fur, 7, 18);
    puff(0, 0.498, 0.18, 0.188, 0.068, 0.16, 0xb53628);
    const collar = [X + 0.167 * k * state.scale, base + 0.542 * state.scale, Z + 0.167 * m * state.scale];
    resetLocal();
    const palm = [x + 0.325 * m + 0.086 * k, pose[q + 1] + pose[q + 4] * 0.86, z - 0.325 * k + 0.086 * m];
    const leash = (i) => add(add(mul(palm, 1 - i), mul(collar, i)), [0, -0.18 * sin(PI * i), 0]);
    for (let j = 0; j < 10; j++)
      tube(leash(j / 10), leash((j + 1) / 10), 0.013, 0.013, 0x8c3632, 5, 26, false);
  }
  const flocks = [
    [-8, 14.12],
    [10.6, 15.94],
    [-10.6, -11.58],
    [21.89, 29.44],
    [4.1, 40],
    [-57, 40],
    [-76, 39.2],
    [20, 69],
    [-5, 114.97],
    [8.8, 2.1],
    [28.8, 14.42],
  ];
  function pigeon(t, i) {
    const [X, Z] = flocks[i >> 1],
      phase = i * 1.75,
      u = t * 0.59 + phase;
    let x = X + 0.77 * cos(u),
      z = Z + 0.397 * sin(u),
      near = 9;
    for (let id of activeSlots) near = min(near, (pose[id * 8] - x) ** 2 + (pose[id * 8 + 2] - z) ** 2);
    let fly = 1 - smoothRange(near, 0.22, 3);
    const q = wrap(t * 0.08 + i * 0.19, 1);
    fly = max(fly, sin(PI * clamp((q - 0.77) / 0.21, 0, 1)));
    const y = ground(z) + (Z > 55 && Z < 100 ? 0.08 : 0.033) + fly * 1.147;
    state.off = [x + 0.5 * fly * sin(i), y, z];
    state.turn = Math.atan2(-sin(u), 0.5 * cos(u));
    state.scale = 1.085;
    const neck = 0.305 - 0.091 * max(0, sin(3.8 * t + i)) + 0.012 * cos(t * 8 + i);
    puff(0, 0.172, 0, 0.118, 0.118, 0.198, i % 4 ? 0x798098 : 0xb4aeb3);
    puff(0, 0.234, 0.081, 0.085, 0.109, 0.086, 0x45616a);
    puff(0, neck, 0.144, 0.082, 0.088, 0.084, 0x505567);
    tube([0, neck, 0.212], [0, neck - 0.015, 0.291], 0.027, 0.002, 0xf1ab62, 6);
    for (let s of sides) {
      puff(0.065 * s, neck + 0.016, 0.181, 0.016, 0.017, 0.016, 0xf3b04b, 5);
      puff(0.075 * s, neck + 0.016, 0.187, 0.011, 0.012, 0.012, 0x221c24, 5);
      tube(
        [0.092 * s, 0.198, 0.053],
        [s * (0.126 + 0.284 * fly), 0.163 + 0.304 * fly * sin(t * 21 + i), -0.169],
        0.083,
        0.034,
        0x494c60,
        7,
        18,
      );
      tube(
        [s * 0.04, 0.14, 0],
        [s * 0.051, 0.014, 0.057 * s * sin(t * 8 + phase)],
        0.013,
        0.011,
        0xb8534d,
        5,
      );
    }
    tube([0, 0.156, -0.11], [0, 0.18, -0.27], 0.064, 0.025, 0x3d4150, 6);
    resetLocal();
  }
  function squirrel(t, i) {
    const [x, z, y] = [
      [-24, 11, -2.09],
      [24, 18.36, -2.09],
      [14.6, 61, -3.7],
      [-16.4, 73, -3.7],
      [-61.4, 35.12, -3.7],
      [85, 44.67, -3.7],
      [-9.4, 0.91, 0.01],
      [14, 53.1, -3.76],
    ][i];
    const u = t * 0.86 + i * 2.37,
      run = smoothRange(abs(cos(u)), 0.51, 0.89),
      hop = abs(sin(t * 9)) * run;
    state.off = [x + 1.64 * sin(u), y + 0.092 * hop, z + 0.207 * cos(u)];
    state.turn = 1.565 * Math.tanh(8 * cos(u));
    state.scale = 1.19;
    const fur = i % 2 ? 0x806257 : 0xa55e39,
      head = 0.421 - 0.214 * run;
    puff(0, 0.174, 0, 0.105, 0.172, 0.14, fur);
    puff(0, 0.177, 0.068, 0.077, 0.139, 0.088, 0xe7b684);
    puff(0, head, 0.092 + 0.136 * run, 0.115, 0.115, 0.128, fur);
    for (const s of sides) {
      puff(s * 0.069, head + 0.098, 0.048 + 0.136 * run, 0.043, 0.064, 0.04, fur);
      puff(s * 0.075, head + 0.015, 0.18 + 0.136 * run, 0.023, 0.028, 0.023, 0x211f28);
      puff(s * 0.076, 0.054, 0.036, 0.053, 0.046, 0.108, fur);
      tube([0.091 * s, 0.253, 0.074], [0.036 * s, 0.29 - 0.166 * run, 0.193], 0.035, 0.025, fur, 6, 18);
    }
    puff(0, 0.291 - 0.171 * run, 0.196, 0.044, 0.044, 0.044, 0x73412d);
    for (let j = 0; j < 8; j++) {
      const k = j / 7,
        r = 0.056 + 0.06 * sin(PI * k);
      puff(
        0.036 * sin(3 * t + i) * k,
        0.126 + 0.395 * k - 0.22 * run * k,
        -0.091 - 0.193 * sin(PI * 0.84 * k) - 0.21 * run * k,
        r,
        r * 1.26,
        r,
        fur,
        6,
      );
    }
    resetLocal();
  }
  function footprint(t, id) {
    const p = id * 8;
    if (!pose[p + 6]) return;
    const foot = Math.floor((pose[p + 5] + 0.6) / PI),
      prev = steps.get(id);
    if (prev === foot) return;
    steps.set(id, foot);
    const a = pose[p + 3],
      k = foot % 2 ? 0.118 : -0.118,
      x = pose[p] + cos(a) * k,
      z = pose[p + 2] - sin(a) * k;
    let y = ground(z);
    if (id <= 200 && people[id - 1].route === 3) return;
    if ((abs(z) > 2 && abs(z) < 7.4) || (z < -16 && z > -23) || (z > 21.4 && z < 25.45))
      y = Math.ceil((y - 0.0001) / 0.18) * 0.18;
    if (z > 120) return;
    if (z > 25.45) y = -3.713;
    prints.push([x, y + 0.014, z, a, t]);
  }
  function life(t) {
    state.idx = 0;
    resetLocal();
    if (state.pref.fauna) {
      if (activeSlots.includes(210)) dog(t, 210, state.dogPace, state.dogSniff, true);
      if (activeSlots.includes(211)) dog(t, 211, pose[211 * 8 + 6], 1 - pose[211 * 8 + 6], false);
      if (!state.dayState.late) {
        for (let i = 0; i < (state.conditions.rain ? 8 : 22); i++) pigeon(t, i);
        for (let i = 0; i < 8; i++) squirrel(t, i);
      }
    }
    if (state.snow > 0.09 && state.pref.details) {
      for (const id of activeSlots) footprint(t, id);
      while (prints.length > 630 || (prints.length && prints[0][4] < t - 21)) prints.shift();
      for (const [x, y, z, a, stamp] of prints) {
        state.off = [x, y, z];
        state.turn = a;
        const c = [smoothRange(t - stamp, 12, 21), 0, 0];
        for (const [u, v] of [
          [-1, -1],
          [-1, 1],
          [1, 1],
          [1, 1],
          [1, -1],
          [-1, -1],
        ])
          point([u * 0.066, 0, v * 0.148], up, [c[0], u, v], 46);
      }
      resetLocal();
    }
    critters.count = state.idx / 11;
    gl.bindBuffer(34962, stream);
    gl.bufferData(34962, state.data.subarray(0, state.idx), 35040);
    state.idx = 0;
  }

  Object.assign(state, { prints, critters, life });
}
