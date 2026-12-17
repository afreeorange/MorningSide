import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
export function setupSkyline(state) {
  const { sides, PI, bead, cornice, rand, pick, cyl } = state;
  // Set-back residence halls seen above the two corners of Butler
  for (let s of sides) {
    if (s > 0) {
      state.roomID += 161;
      continue;
    } // Preserve the former 156 window and 5 dormer IDs.
    state.turn = PI;
    state.off = [s * 59, -3.81, 138];
    let h = 40;
    bead(0, h / 2, -11, 37, h, 22, 0x995a44, 9);
    cornice(37, 22, -11, h);
    for (let j = -6; j <= 6; j++) {
      for (let k = 0; k < 12; k++) {
        let y = 1.773 + (k * h) / 12;
        bead(j * 2.621, y, 0.112, 1.25, 1.91, 0.229, 0x504946, 3);
        bead(j * 2.621, y - 0.97, 0.2, 1.519, 0.151, 0.342, trim);
        bead(j * 2.621, y, 0.237, 1.322, 0.084, 0.104, base);
      }
      if (s < 0) bead(j * 2.621 + 1.3, h * 0.5, 0.044, 0.276, h, 0.26, stone);
    }

    for (let j of [h - 7, h - 6, h - 1]) bead(0, j, 0.086, 37, 0.321, 0.4, stone);
    bead(s * 5.6, h + 2.48, -11, 4.63, 6.18, 6.431, 0x8b5946, 9);
  }
  state.turn = 0;
  state.off = [0, 0, 0];
  // The backdrop is kept low-detail so more of the render budget goes to the plaza.
  bead(0, -5.17, 14, 1480, 1.79, 970, 0x72665e);
  for (let s of sides) {
    for (let i = -7; i <= 7; i++) {
      let x = i * 19.22,
        z = s < 0 ? -157.9 : 177.65,
        h = rand(15, 44);
      bead(x, h / 2 - 4, z, 18.72, h, 23, pick([0x997e6e, 0x927973, 0x81584d, 0x90685b, 0xa79476]), 10);
      bead(x, h - 3.9, z, 19.12, 0.69, 23.4, 0x736863);
      bead(x + 1.36, h - 2, z, 9, 4, 8, 0x90847c);
      for (let j = -1; j <= 1; j++) bead(x + 4.27 * j, h - 2.867, z + 7, 2.3, 1.79, 2.1, 0xb3a494);
      if (i % 3 === 1) {
        cyl(x - 5, h - 0.33, z, 2.2, 4.43, 0x64564c, 11);
        cyl(x - 5, h + 2.6, z, 2.43, 1.44, 0x56463a, 12, 26, 0.118);
      }
      let H = rand(23, 48);
      bead(x + 7, H / 2 - 4, z + s * 29.26, 20, H, 28, pick([0xb8a486, 0x977565, 0x896b5e]), 10);
      let t = rand(17, 43);
      if (i !== 1 && i !== 2)
        bead(
          121.75 * s,
          t / 2 - 4,
          i * 20 + 14,
          24,
          t,
          18.66,
          pick([0xa17661, 0x88635a, 0x795148, 0xac997f]),
          10,
        );
      if (i !== 1 && i !== 2) bead(121.75 * s, t - 3.78, i * 20 + 14, 24.57, 0.613, 19.2, base);
    }
  }
}
