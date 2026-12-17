export function setupStonework(state) {
  const {
    PI,
    rod,
    sub,
    unit,
    cross,
    min,
    max,
    smoothQuad,
    color,
    clamp,
    T,
    sin,
    cos,
    mul,
    abs,
    up,
    add,
    oval,
  } = state;
  // Broadway at W 116th. In this frame x runs south, z runs west towards the curb.

  state.off = [-93.86, -3.737, 40];
  state.turn = -PI / 2;
  state.scale = 1;
  state.seed = 853172;
  const soot = 0x21252d,
    ridge = 0x3d4047,
    gilt = 0xe4bb65,
    granite = 0xd4b49e,
    ledge = 0xe1c6af,
    shade = 0xab8c7b;
  const marble = 0xe9e4d9,
    iv = 0xf1ede5,
    half = 0xd6cfc1,
    crease = 0xa59c90;
  const world = (x, y, z) => [-93.86 - z, y - 3.737, 40 + x];
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function wire(seq, r, col = soot, n = 5) {
    for (let i = 1; i < seq.length; i++) rod(seq[i - 1], seq[i], r, col, n);
  }
  const steps = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i));
  const curve = (n, r, c, f, k = 5) => wire(steps(n, f), r, c, k);
  // Parametric patch with continuous normals along shared edges. Used for
  // folded stone, fluting and complexions that need more than a simple lathe.
  function patch(n, m, fn, pigment, material = 53, loop = false) {
    let rows = steps(m, (v) => steps(n, (u) => fn(u, v)));
    let normals = rows.map((row, j) =>
      row.map((p, i) => {
        let dx = sub(row[i === n ? (loop ? 1 : n) : i + 1], row[i ? i - 1 : loop ? n - 1 : 0]);
        return unit(cross(dx, sub(rows[min(j + 1, m)][i], rows[max(0, j - 1)][i])));
      }),
    );
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        let a = rows[j],
          b = rows[j + 1],
          na = normals[j],
          nb = normals[j + 1];
        const tint = typeof pigment === 'function' ? pigment((i + 0.5) / n, (j + 0.5) / m) : pigment;
        smoothQuad(a[i], a[i + 1], b[i + 1], b[i], na[i], na[i + 1], nb[i + 1], nb[i], color(tint), material);
      }
  }
  function blend(rows, t) {
    const q = clamp(t, 0, 1) * (rows.length - 1),
      j = min(rows.length - 2, Math.floor(q)),
      w = q - j;
    return rows[j].map((a, k) => a * (1 - w) + rows[j + 1][k] * w);
  }
  function form(rows, c = marble, n = 28, adjust) {
    patch(
      n,
      rows.length - 1,
      (u, v) => {
        let [y, x, z, w, d] = blend(rows, v),
          a = T * u;
        return adjust ? adjust(a, y, x, z, w, d) : [x + w * sin(a), y, z + d * cos(a)];
      },
      c,
      53,
      true,
    );
  }
  function sweep(rows, c = marble, n = 12) {
    const p = rows.map((r) => r.slice(0, 3));
    let right;
    const sections = p.map((p0, i) => {
      const axis = unit(sub(p[min(i + 1, p.length - 1)], p[max(0, i - 1)]));
      right = right
        ? unit(sub(right, mul(axis, dot3(axis, right))))
        : unit(cross(axis, abs(axis[2]) > 0.89 ? up : [0, 0, 1]));
      return [p0, mul(right, rows[i][3]), mul(cross(axis, right), rows[i][4] ?? rows[i][3])];
    });
    patch(
      n,
      rows.length - 1,
      (u, v) => {
        const [o, a, b] = sections[Math.round(v * (rows.length - 1))];
        return add(o, add(mul(a, cos(T * u)), mul(b, sin(T * u))));
      },
      c,
      53,
      true,
    );
  }
  const beadlet = (x, y, z, w, h, d, c = marble, n = 10, k = 6) => oval(x, y, z, w, h, d, c, n, 53, k);
  const bell = (a, b) => Math.exp(-a * a - b * b);
  const masks = [-1, 1];

  Object.assign(state, {
    soot,
    ridge,
    gilt,
    granite,
    ledge,
    shade,
    marble,
    iv,
    half,
    crease,
    world,
    wire,
    steps,
    curve,
    patch,
    blend,
    form,
    sweep,
    beadlet,
    bell,
  });
}
