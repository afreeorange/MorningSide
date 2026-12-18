// The north elevation runs west from the Butler walk. The service wing
// continues down Broadway alongside Carman. Dimensions are fitted to the map.
const origin = [-44, -3.78, 116];
// Material 61 is matte white cladding. Material 56 is reflective booth glass.
const panelMaterial = 61;
const panelWhite = 0xf5f6f7,
  brick = 0x934b41,
  steel = 0x8da7ab,
  aluminum = 0xc3cacc,
  shadow = 0x263338,
  blue = 0x293f50,
  zinc = 0x99a3ad;
const atriumLeft = 14,
  atriumRight = 36,
  eaves = 17;

export function setupLernerHall(state) {
  const { block, frameAt, cyl, rod, PI, sides, legend, light, hedge, sin, cos, color } = state;
  const { off, turn, seed, roomID } = state;
  // Keep the clipped hedges clear of the entrances on both walks.
  for (const x of [-46.4, -65.35]) {
    const w = x === -46.4 ? 16.2 : 14.9;
    hedge(x, 112.97, w, 0.55, 0.86);
    for (const s of sides) hedge(x + (s * w) / 2, 108, 0.54, 10, 0.84);
  }
  state.off = origin;
  state.turn = PI;

  function slit(x, y, w, h, split = false) {
    block(x, y, 0.029, w + 0.19, h + 0.2, 0.09, shadow);
    light(x, y, 0.087, w, h, color(blue, 1 + 0.23 * cos(x * 21 + y)));
    for (const s of sides) block(x + s * (w / 2 + 0.048), y, 0.115, 0.068, h + 0.17, 0.16, 0x756c63);
    block(x, y - h / 2 - 0.065, 0.14, w + 0.23, 0.095, 0.29, aluminum);
    if (split) block(x, y + 0.08, 0.13, w, 0.051, 0.057, aluminum);
  }
  function storefront(x, z, w, bottom, h, n, rows) {
    block(x, bottom + h / 2, z - 0.12, w, h, 0.18, shadow);
    for (let i = 0; i < n; i++) {
      const u = x + w * ((i + 0.5) / n - 0.5);
      light(u, bottom + h / 2, z, w / n - 0.038, h, color(blue, 1 + 0.32 * sin(i * 19)));
    }
    for (let i = 0; i <= n; i++)
      block(x + w * (i / n - 0.5), bottom + h / 2, z + 0.066, 0.083, h, 0.158, aluminum);
    for (let j = 0; j <= rows; j++) block(x, bottom + (h * j) / rows, z + 0.06, w, 0.085, 0.116, aluminum);
  }
  function vestibule(x, z) {
    storefront(x, z, 5.2, 0.04, 3.11, 4, 1);
    block(x, 2.45, z + 0.13, 5.2, 0.13, 0.14, aluminum);
    for (let i = -1.5; i <= 1.5; i++) {
      const u = x + i * 1.3;
      block(u, 0.16, z + 0.132, 1.22, 0.22, 0.071, steel);
      block(u, 1.02, z + 0.14, 1.22, 0.067, 0.087, steel);
      block(u, 1.72, z + 0.146, 0.251, 0.278, 0.016, 0x365278);
      for (let j = 0; j < 3; j++) block(u, 1.78 - j * 0.046, z + 0.159, 0.188, 0.013, 0.011, panelWhite);
      const pull = u + Math.sign(i) * (Math.abs(i) > 1 ? -0.47 : 0.47);
      rod([pull, 0.86, z + 0.22], [pull, 1.39, z + 0.22], 0.026, aluminum);
      for (const y of [0.86, 1.39]) block(pull, y, z + 0.17, 0.061, 0.051, 0.145, aluminum);
    }
    block(x, 0.05, z + 0.16, 5.47, 0.1, 0.57, zinc);
  }
  function lintel(x, w) {
    block(x, 3.5, -0.45, w, 0.81, 1.18, panelWhite, panelMaterial);
    block(x, 3.94, -0.46, w, 0.092, 1.28, zinc);
    legend('ALFRED LERNER HALL', x, 3.355, 0.158, 0.286, 0x392f2e);
  }

  // The corner is open below the cantilever, with two banks of doors.
  block(7, 14.5, -11, 14, 5, 22, panelWhite, panelMaterial);
  block(7.02, 6, -15.35, 13.96, 12, 13.3, brick, 48);
  block(10.72, 6, -4.35, 6.56, 12, 8.7, panelWhite, panelMaterial);
  block(3.74, 6, -5, 7.51, 12, 6.02, shadow);
  block(3.7, 3.83, -4.25, 7.47, 0.31, 8.51, panelWhite, panelMaterial);
  block(0.43, 1.59, -0.43, 0.86, 3.18, 0.86, panelWhite, panelMaterial);
  cyl(0.43, 8, -0.43, 0.437, 8.04, brick, 32, 48);
  cyl(0.43, 4.055, -0.43, 0.455, 0.13, shadow, 28);
  lintel(4.1, 8.2);
  vestibule(4.017, -0.36);
  storefront(4.12, -0.55, 6.72, 4, 8, 6, 6);
  for (let i = 0; i < 3; i++) slit(1.87 + i * 2.76, 14.6, 1.02, 2.07);
  block(11.46, 8.56, 0.051, 3.95, 16.47, 0.139, 0xb6cac4, 57);
  for (const y of [3.9, 8.03, 12.13]) block(11.46, y, 0.13, 3.98, 0.127, 0.079, panelWhite, panelMaterial);
  block(10.71, 0.29, 0.076, 6.53, 0.58, 0.19, 0xada090, panelMaterial);

  // Narrow white returns leave the glass-block strip and full-height atrium exposed.
  for (const x of [13.76, 36.24])
    block(x, 8.5, 0.045, 0.48, 17, 0.38, panelWhite, panelMaterial);
  block(25, 17.04, 0.069, 22.96, 0.19, 0.59, panelWhite, panelMaterial);

  frameAt(0, 0, -PI / 2, () => {
    block(-15.36, 1.935, 0, 13.3, 3.87, 0.22, panelWhite, panelMaterial);
    block(-15.36, 0.265, 0.11, 13.3, 0.53, 0.124, 0xb5a599);
    for (let i = 0; i < 7; i++) {
      const x = -20.96 + i * 1.865;
      frameAt(x, 0.11, 0, () => slit(0, 2.1, 0.66, 2.54));
      for (const y of [5.98, 10.01]) slit(x, y, 0.765, 2.19, true);
    }
    for (let i = 0; i < 11; i++) slit(-20.95 + i * 1.947, 14.6, 0.809, 2.1);
    lintel(-4.48, 8.96);
    block(-1.39, 1.54, -0.46, 1.17, 3.08, 0.258, blue, 3);
    vestibule(-4.8, -1.54);
    block(-8.1, 1.56, -0.65, 1.28, 3.12, 1.32, panelWhite, panelMaterial);
    storefront(-4.69, -1.37, 8.12, 4, 8, 7, 6);
    cyl(-7.64, 8, -0.417, 0.342, 8.09, 0xc2bfb6, 24, panelMaterial);
    // Curved bay with six continuous rings and radial glazing bars.
    cyl(-4.67, 8, -1.284, 1.36, 8.01, blue, 36, 58);
    for (let j = 0; j <= 6; j++) cyl(-4.67, 4 + (8 * j) / 6, -1.284, 1.395, 0.091, aluminum, 36);
    for (let j = -3; j <= 3; j++) {
      const a = (j * PI) / 6;
      block(-4.67 + 1.37 * sin(a), 8, -1.284 + 1.37 * cos(a), 0.072, 8, 0.074, aluminum);
    }
    for (let j = 0; j <= 8; j++) block(-8.56 + j, 4.51, 0.107, 0.049, 1.09, 0.06, steel);
    for (let j = 0; j < 7; j++)
      block(-4.56, 4.133 + 0.15 * j, 0.112, 8.05, j === 6 ? 0.066 : 0.023, 0.042, aluminum);
    for (let j = 0; j < 3; j++) block(-2.75 - j * 2, 3.063, -0.68, 0.29, 0.066, 0.23, 0xffe5aa, 13);
  });
  // A silver mechanical penthouse behind the limestone attic.
  block(7.63, 18.83, -12.01, 11.92, 3.71, 17.08, zinc, 59);
  block(7.63, 20.74, -12.01, 12.21, 0.164, 17.35, aluminum);
  for (let i = 0; i < 3; i++) {
    const x = 3.56 + i * 4.06;
    block(x, 19.24, -3.471, 2.18, 1.064, 0.122, shadow);
    for (let j = 0; j < 7; j++) block(x, 18.81 + j * 0.142, -3.378, 2.16, 0.068, 0.127, steel);
    block(x, 20.96, -17.4, 2.71, 0.32, 2.69, steel);
    cyl(x, 21.19, -17.4, 1.12, 0.19, shadow, 16);
  }

  // Broadway wing and the narrow return west of Carman.
  block(43, 11.2, -11, 14, 22.4, 22, brick, 48);
  block(46, 11.2, -33.99, 8, 22.4, 24, brick, 48);
  for (const [x, w, d] of [
    [43, 14, 22],
    [46, 8, 46],
  ]) {
    for (const [y, h, over, c, m] of [
      [2.21, 4.42, 0.112, panelWhite, panelMaterial],
      [14.15, 0.28, 0.138, panelWhite, panelMaterial],
      [20.59, 3.54, 0.086, panelWhite, panelMaterial],
      [22.42, 0.42, 0.27, 0x60968d, 26],
      [22.76, 0.26, 0.48, 0x7eb1a5, 26],
      [22.96, 0.12, 0.49, shadow, 26],
    ]) {
      const length = d === 46 ? 24 : d;
      block(x, y, d === 46 ? -34 : -11, w + over * 2, h, length + over * 2, c, m);
    }
    block(x, 23.035, -d / 2, w, 0.08, d, 0x798e8e);
  }
  block(43.3, 24.51, -11, 11, 3, 19, 0x487b74, 59);
  block(43.3, 26.07, -11, 11.3, 0.19, 19.3, 0x7bafa1);
  function brickFront(width, count) {
    for (let i = 0; i < count; i++) {
      const x = width * ((i + 0.5) / count - 0.5);
      for (const y of [6.94, 11.56, 16.58]) slit(x, y, 0.94, 2.42, true);
      frameAt(x, 0.11, 0, () => {
        slit(0, 20.77, 0.79, 1.96);
        if (i % 2 === 0) slit(0, 2.32, 0.91, 2.53);
      });
    }
  }
  frameAt(43, 0, 0, () => brickFront(14, 6));
  frameAt(50, -23, PI / 2, () => brickFront(46, 19));
  frameAt(46, -46, PI, () => brickFront(8, 3));
  buildAtrium(state);
  Object.assign(state, { off, turn, seed, roomID });
}

function buildAtrium({ block, brace, rod, sides, light, oval }) {
  const mid = (atriumLeft + atriumRight) / 2,
    width = atriumRight - atriumLeft;
  block(mid, 8.45, -15, width, 16.9, 14, 0x405261);
  block(mid, 0.073, -4, width, 0.15, 8, 0x81948d);
  block(mid, eaves, -11, width, 0.29, 22, steel);
  // Lanterns, vents and standing seams visible in the plan and high view.
  for (let i = 0; i < 11; i++) {
    const x = 15 + i * 2;
    block(x, 17.29, -4.18, 1.86, 0.3, 7.71, 0x426672);
    for (const s of sides) block(x + s * 0.945, 17.48, -4.18, 0.073, 0.1, 7.74, aluminum);
    for (let j = 0; j < 3; j++) block(x, 17.465, -2.25 - j * 1.94, 1.92, 0.091, 0.083, steel);
    block(x, 17.19, -15, 0.082, 0.11, 13.92, zinc);
    if (i % 2 === 0) oval(x, 17.18, -9.11, 0.84, 0.372, 0.78, aluminum, 10, 26, 4);
  }
  for (let k = 0; k < 4; k++) {
    const y = k * 3.88;
    block(mid, y + 0.121, -6.78, width, 0.26, 2.59, 0x879b9a);
    block(mid, y + 3.82, -6.14, width, 0.18, 0.24, 0xcda76b);
    for (let j = 0; j < 8; j++) {
      const x = 15.38 + j * 2.75;
      light(x, y + 1.91, -7.92, 2.34, 2.95, 0x345363);
      block(x, y + 3.561, -6.28, 1.57, 0.073, 0.189, 0xffdf96, 13);
    }
  }
  // Each pair gains one floor, switching between the front and rear tracks.
  for (let k = 0; k < 8; k++) {
    const back = k % 2,
      z = back ? -4.21 : -1.98;
    const y = 0.24 + 1.94 * k,
      a = y + back * 1.94,
      b = y + (1 - back) * 1.94;
    const x = back ? 15 : 35;
    block(x, y + 1.94, -3.095, 2.08, 0.24, 4.39, 0x9cb2ae);
    brace(16, a, 34, b, z, 0.32, 2.12, 0x9fb0ab);
    brace(16, a - 0.14, 34, b, z + 1.04, 0.152, 0.141, 0x345563);
    for (const s of sides) {
      const edge = z + s * 0.99;
      for (const h of [0.42, 0.7, 1.12])
        brace(16, a + h, 34, b + h, edge, h > 1 ? 0.069 : 0.033, 0.056, aluminum);
      for (let i = 0; i <= 12; i++) {
        block(16 + 1.5 * i, a + ((b - a) * i) / 12 + 0.61, edge, 0.048, 1.01, 0.049, steel);
      }
    }
    for (let i = 0; i < 6; i++) {
      const u = 17.5 + 3 * i;
      block(u, a + ((b - a) * (i + 0.5)) / 6 - 0.23, z + 0.67, 0.614, 0.063, 0.112, 0xffe6ae, 13);
    }
  }
  for (const x of [15.83, 34.17]) for (const z of [-1.22, -4.91]) block(x, 8.5, z, 0.177, 17, 0.177, steel);
  // Trussed header, tension rods, projecting patch fittings and transoms.
  for (let i = 0; i <= 11; i++) {
    const x = 14 + i * 2;
    block(x, 8.48, 0.045, 0.088, 16.96, 0.184, 0x527c83);
    block(x, 16.23, -0.073, 0.128, 1.43, 0.31, aluminum);
    if (i < 11) brace(x, 15.56, x + 2, 16.91, -0.1, 0.113, 0.223, aluminum);
    if (i % 2 === 1 && i !== 11) {
      rod([x, 0, 0.44], [x, 17, 0.44], 0.036, steel);
      for (let j = 1; j <= 9; j++) {
        const y = j * 1.55;
        block(x, y, 0.212, 0.145, 0.147, 0.56, aluminum);
        for (const s of sides) rod([x, y, 0.43], [x + 0.38 * s, y + 0.52, 0.08], 0.018, steel, 4);
      }
    }
  }
  for (let j = 0; j <= 10; j++) block(mid, 1.55 * j, 0.031, width, 0.075, 0.181, steel);
  for (const y of [15.55, 16.94]) block(mid, y, 0.14, width, 0.204, 0.48, aluminum);
}

// A single flat pane needs no sorting. Draw after opaque surfaces in both
// the main view and puddles, without baking its shadow across the ramps.
export function setupAtriumGlass(state) {
  const { off, turn, PI, face, mesh, gl, draw } = state;
  state.off = origin;
  state.turn = PI;
  face(
    [atriumLeft, 0, 0],
    [atriumRight, 0, 0],
    [atriumRight, eaves, 0],
    [atriumLeft, eaves, 0],
    0xffffff,
    60,
  );
  const glass = mesh();
  Object.assign(state, { off, turn });
  state.drawAtriumGlass = () => {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    draw(glass);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
  };
}
