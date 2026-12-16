import { slate } from '../../config/colors.ts';
import { sides } from '../../engine/math.js';
import { stone, trim, glass } from '../../config/colors.ts';
export function rooftops(geo) {
  const { cyl, lathe, bead } = geo;
  // Roof vents, flashing and penthouses beyond College Walk
  for (let s of sides) {
    for (let k = 0; k < 3; k++) {
      const x = s * (78.6 + 8.08 * k),
        z = 68.1 + k * 11.2;
      bead(x, 20.76, z, 4.873, 1.657, 7.23, 0x8a918e);
      bead(x, 21.72, z, 5.23, 0.386, 7.64, 0xc1c5c4);
      for (let j = -1; j <= 1; j++) cyl(x, 21.988, z + j * 2.33, 0.937, 0.216, slate, 12);
    }
    for (let z of [-76, 81]) {
      let x = s * (z < 0 ? 57 : 66),
        t = (z < 0 ? 2 : -3.8) + 28.18;
      bead(x, t, z, 12.1, 0.128, 28.35, 0x67968c);
      for (let j = -6; j <= 6; j++) bead(x, t + 0.091, z + 2 * j, 11.845, 0.068, 0.047, 0x588278);
      for (let j = -1; j <= 1; j++) {
        bead(x + s * 0.5, t + 0.45, z + 8 * j, 3.71, 0.926, 2.33, 0x648481);
        bead(x + s * 0.5, t + 0.926, z + 8 * j, 3.93, 0.116, 2.54, 0x82a39c);
      }
    }
    for (let k = -1; k <= 1; k++) {
      let X = s * 17.98 + 1.187 * k;
      bead(X, 21.326, -38.019, 0.89, 0.333, 1.23, 0x8d9490);
      bead(X, 21.533, -38.019, 0.986, 0.101, 1.336, 0xb5b9b4);
    }
    // A masonry rhythm at the two side stair ends
    for (let x of [46.45, 54, 62.6]) {
      bead(s * x, 0.737, 21.41, 0.867, 5.933, 1.024, stone, 2);
      bead(s * x, 3.691, 21.41, 1.223, 0.209, 1.278, trim);
    }
    for (let x = 46.71; x < 62.6; x += 0.54)
      lathe(
        x * s,
        2.214,
        21.428,
        [
          [0, 0.158],
          [0.29, 0.172],
          [0.636, 0.093],
          [0.828, 0.124],
          [1.12, 0.13],
        ],
        stone,
        8,
        26,
      );
    bead(s * 54.465, 3.452, 21.415, 16.12, 0.252, 0.747, trim);
  }

  for (let side of sides) {
    for (let i = 0; i < 10; i++) {
      let t = -44.281 - i * 2.762;
      bead(29.541 * side, 10.91, t, 0.189, 5.336, 1.503, glass, 3);
      bead(29.541 * side, 16.991, t, 0.19, 2.143, 1.391, glass, 3);
      for (let h of [8.222, 13.612, 15.98, 18.13]) bead(29.65 * side, h, t, 0.319, 0.209, 1.967, trim);
    }
    for (let x of [17.38, 19.98, 23.31, 26, 28.56]) {
      let z = x < 21 ? -35.74 : -42.23;
      for (let j of sides) bead(x * side + j * 0.842, 11.19, z, 0.121, 6.707, 0.216, trim);
    }
  }
  for (let k = -16; k <= 16; k++) {
    bead(k * 0.279, 13.37, -31.79, 0.15, 0.153, 0.091, stone);
  }
  for (let j = -1; j <= 1; j++)
    for (let k = 0; k < 10; k++) bead(j * 7.122, 23.984, -30.132 - 0.812 * k, 6.685, 0.122, 0.024, 0x908e85);
}
