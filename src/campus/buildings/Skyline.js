import { pick, rand, sides } from '../../engine/math.js';
import { stone, trim, base } from '../../config/colors.ts';
export function skyline(geo) {
  const { cyl, bead } = geo;
  // The backdrop is kept low-detail so more of the render budget goes to the plaza.
  bead(0, -5.17, 14, 476, 1.79, 491, 0x72665e);
  for (let s of sides) {
    for (let i = -7; i <= 7; i++) {
      let x = i * 19.22,
        z = s < 0 ? -122.9 : 162.65,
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
      bead(
        113.75 * s,
        t / 2 - 4,
        i * 20 + 14,
        24,
        t,
        18.66,
        pick([0xa17661, 0x88635a, 0x795148, 0xac997f]),
        10,
      );
      bead(113.75 * s, t - 3.78, i * 20 + 14, 24.57, 0.613, 19.2, base);
    }
    for (let x of [81, 97]) {
      bead(x * s, 13.44, -44, 14, 26, 57, 0x966f61, 10);
      bead(x * s, 8.1, 83, 13, 24, 57, 0x8d5b4c, 10);
    }
    for (let x of [32, 53, 74]) {
      bead(s * x, 16, -99, 20, 28, 18, 0x876756, 10);
      bead(s * x, 30.35, -99, 20.3, 0.89, 18.33, trim);
    }
  }
  bead(0, 13, -100, 43, 22, 19, 0x938f86, 10);
  bead(0, 27, -101, 34, 21, 17, 0xaaa49d, 10);
  for (let j = -8; j <= 8; j++) bead(j * 2.09, 27.53, -92.42, 0.345, 20.38, 0.386, stone);
  bead(0, 38.1, -101, 34.73, 1.2, 17.95, base);
  for (let j = -2; j <= 2; j++) bead(j * 6.1, 40.23, -100, 4.7, 3.29, 11, 0x8e8c87);
}
