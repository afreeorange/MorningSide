import { glass } from '../../config/colors.ts';
export function setupMasonry(state) {
  const { box, tube, face, cos, sin, sides, color, cyl } = state;
  // Earl and Buell. Dimensions are fitted to the two satellite views using Low,
  // the brick paths and the adjoining courts as control points. Local +z faces out.

  const save = {
    off: state.off,
    turn: state.turn,
    scale: state.scale,
    part: state.part,
    buildingZ: state.buildingZ,
    seed: state.seed,
    roomID: state.roomID,
  };
  state.scale = 1;
  state.part = 0;
  state.buildingZ = 0;
  const chalk = 0xf3e9da,
    limestone = 0xd7caba,
    reveals = 0x726257,
    slate = 0x515465,
    metal = 0x36363b,
    sash = 0xe1dbcb,
    brick = 0xa45e4d,
    deep = 0x8e5144,
    copper = 0x87b2a6;
  const block = (x, y, z, w, h, d, c, m = 26) => box(x, y, z, w, h, d, c, m);
  const rod = (a, b, r, c = metal, n = 6) => tube(a, b, r, r, c, n, 26, false);
  const panel = (a, b, c, d, col, n, m = 26) => face(a, b, c, d, col, m, n);
  function frameAt(x, z, angle, build) {
    const prev = state.off,
      k = state.turn;
    state.off = [prev[0] + cos(k) * x + sin(k) * z, prev[1], prev[2] + cos(k) * z - sin(k) * x];
    state.turn += angle;
    build();
    state.off = prev;
    state.turn = k;
  }
  function brace(x1, y1, x2, y2, z, h, d, c) {
    const l = Math.hypot(x2 - x1, y2 - y1),
      u = (y1 - y2) / l,
      v = (x2 - x1) / l;
    const quad = (x, y) => [
      [x - (u * h) / 2, y - (v * h) / 2, z + d / 2],
      [x + (u * h) / 2, y + (v * h) / 2, z + d / 2],
      [x + (u * h) / 2, y + (v * h) / 2, z - d / 2],
      [x - (u * h) / 2, y - (v * h) / 2, z - d / 2],
    ];
    const a = quad(x1, y1),
      b = quad(x2, y2);
    for (let i = 0; i < 4; i++) {
      let j = (i + 1) % 4;
      panel(a[i], b[i], b[j], a[j], c);
    }
    panel(...a, c);
    panel(...b.reverse(), c);
  }
  function light(x, y, z, w, h, col = glass) {
    block(x, y, z, w, h, 0.048, col, 3);
  }
  function windowSash(x, y, z, w, h, pair = false, classic = false) {
    const count = pair ? 2 : 1,
      frameCol = classic ? limestone : sash;
    block(x, y, z + 0.024, w + 0.14, h + 0.17, 0.087, reveals);
    block(x, y, z + 0.069, w + 0.025, h + 0.046, 0.088, frameCol);
    light(x, y, z + 0.12, w - 0.132, h - 0.131, classic ? 0x34424b : 0x405362);
    if (pair) block(x, y, z + 0.18, 0.112, h, 0.102, frameCol);
    block(x, y + 0.046 * h, z + 0.172, w, 0.074, 0.079, frameCol);
    for (let j = 0; j < count; j++) {
      const cx = x + ((j - 0.5 * (count - 1)) * w) / count;
      if (!classic) {
        block(cx, y + 0.259 * h, z + 0.159, 0.027, h * 0.408, 0.026, sash);
        block(cx, y + 0.284 * h, z + 0.164, w / count - 0.068, 0.033, 0.047, sash);
      }
    }
    for (const s of sides) block(x + s * (w / 2 - 0.005), y, z + 0.153, 0.083, h + 0.056, 0.119, frameCol);
    block(x, y - h / 2 - 0.089, z + 0.11, w + 0.36, 0.161, 0.316, limestone);
    block(x, y - h / 2 - 0.181, z + 0.04, w + 0.204, 0.039, 0.19, reveals);
    if (classic) block(x, y + h / 2 + 0.123, z + 0.065, w + 0.396, 0.244, 0.266, limestone);
  }
  function entrance(x, y, z, w, h, c) {
    block(x, y + h * 0.5, z + 0.058, w + 0.34, h + 0.24, 0.17, limestone);
    block(x, y + h * 0.5, z + 0.152, w + 0.063, h, 0.084, reveals);
    block(x, y + h * 0.49, z + 0.215, w, h * 0.97, 0.062, c);
    light(x, y + 0.83 * h, z + 0.259, w - 0.22, 0.21 * h, 0x43606b);
    for (const k of sides) {
      light(x + k * w * 0.236, y + 0.444 * h, z + 0.26, w * 0.37, 0.411 * h, 0x32424c);
      block(x + k * w * 0.232, y + 0.155 * h, z + 0.262, w * 0.355, 0.135 * h, 0.043, color(c, 0.86));
      rod(
        [x + 0.062 * k, y + 0.381 * h, z + 0.342],
        [x + 0.062 * k, y + 0.504 * h, z + 0.342],
        0.024,
        0xc29755,
      );
    }
    block(x, y + 0.69 * h, z + 0.262, w, 0.117, 0.152, c);
    block(x, y + 0.04, z + 0.229, w + 0.35, 0.076, 0.541, limestone);
  }
  function pipe(x, z, h) {
    rod([x, 0.14, z], [x, h, z], 0.05, metal, 7);
    for (let j = 1; j < h; j += 2.38) cyl(x, j, z, 0.067, 0.085, 0x605953, 8, 26);
  }
  function mould(w, d, y, rows) {
    for (const [v, h, ext, c] of rows) block(0, y + v, 0, w + 2 * ext, h, d + 2 * ext, c);
  }

  Object.assign(state, {
    save,
    chalk,
    limestone,
    reveals,
    slate,
    metal,
    sash,
    deep,
    copper,
    block,
    rod,
    panel,
    frameAt,
    brace,
    light,
    windowSash,
    entrance,
    pipe,
    mould,
  });
}
