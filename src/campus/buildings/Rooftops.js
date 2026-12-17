import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { glass } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
export function setupRooftops(state) {
  const { sides, bead, lathe } = state;
  // Roof vents, flashing and penthouses beyond College Walk
  for (let s of sides) {
    for (let z of [-75, 88]) {
      let x = s * (z < 0 ? (s < 0 ? 83 : 51) : 85),
        t = (z < 0 ? 2 : -3.8) + 28.18;
      bead(x, t, z, 12.1, 0.128, 28.35, 0x67968c);
      for (let j = -6; j <= 6; j++) bead(x, t + 0.091, z + 2 * j, 11.845, 0.068, 0.047, 0x588278);
      for (let j = -1; j <= 1; j++) {
        bead(x + s * 0.5, t + 0.45, z + 8 * j, 3.71, 0.926, 2.33, 0x648481);
        bead(x + s * 0.5, t + 0.926, z + 8 * j, 3.93, 0.116, 2.54, 0x82a39c);
      }
    }
    state.buildingZ = 5;
    for (let k = -1; k <= 1; k++) {
      let X = s * 17.98 + 1.187 * k;
      bead(X, 21.326, -38.019, 0.89, 0.333, 1.23, 0x8d9490);
      bead(X, 21.533, -38.019, 0.986, 0.101, 1.336, 0xb5b9b4);
    }
    state.buildingZ = 0;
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

  state.buildingZ = 5;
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
  state.buildingZ = 0;

  for (let s of sides) {
    bead(s * 211, 8.2, 40, 22, 25, 30, 0x967266, 10);
    bead(s * 196, 10, 34, 17, 28, 12, 0x867066, 10);
  }

  for (const s of sides) {
    bead(s * 84, 1.421, -2.45, 22.05, 1.451, 10.4, 0xb8ac96, 2);
    bead(s * 84, -0.44, -2.45, 22.12, 2.61, 10.4, base, 2);
    for (let j = 0; j < 9; j++) {
      const x = 52.5 + 4.94 * j;
      bead(x * s, -0.911, 23.635, 0.836, 5.67, 0.186, 0xbda88e, 2);
      bead(x * s, 1.991, 23.647, 1.03, 0.249, 0.264, stone);
    }
    bead(s * 73.9, 1.818, 23.648, 43.64, 0.289, 0.423, stone);
  }
  bead(0, -0.807, -73.32, 190, 5.805, 131.72, base, 2);
  for (let z of [-57, -80, -101, -126]) {
    for (let x of [37, 69, 91]) bead(x, 2.175, z, 1.75, 0.036, 15, 0x9c6052, 41);
  }
  for (const s of sides) {
    for (let i = 0; i < 5; i++) bead(s * (62.5 + i * 6.5), 2.167, -43.9, 1.73, 0.028, 20, 0x9f6250, 41);
  }
}
