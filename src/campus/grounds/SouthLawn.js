import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
export function setupSouthLawn(state) {
  const { bead, sides, lamp, grass, hedge, rand } = state;
  // Long paths and limestone terrace in front of Butler
  bead(0, -3.744, 115.18, 16.3, 0.077, 10.33, stone, 1);
  for (let s of sides) {
    for (let x of [11.662, 18.538]) {
      bead(s * x, -3.156, 114.123, 6.51, 1.246, 0.633, stone, 2);
      bead(s * x, -2.499, 114.123, 6.711, 0.171, 0.778, trim, 2);
    }
    for (let j = 0; j < 3; j++) lamp(s * 8.28, -3.755, 111.116 + j * 4.58);
    for (let k = 0; k < 2; k++) {
      const x = s * (18 + 14 * k);
      bead(x, -3.71, 119.54, 12.2, 0.124, 4.72, 0x548438, 8);
    }
  }

  for (const s of sides) {
    grass(s * 46.7, 84.8, 17.3, 27.8);
    grass(s * 65.37, 84.8, 15.4, 27.8);
    bead(36.08 * s, -3.769, 101.35, 3.78, 0.042, 98, 0xa55d49, 41);
    bead(56.4 * s, -3.769, 84.8, 2.04, 0.042, 31, 0xa55d49, 41);
    bead(56 * s, -3.767, 100.75, 39, 0.043, 3.43, 0xa55d49, 41);
    grass(s * 46.41, 108, 16.65, 10.7);
    grass(s * 65.37, 108, 15.4, 10.7);
  }
  grass(49.8, 120.72, 15.4, 10.45);
  grass(67.4, 119.7, 14.4, 9.4);
  hedge(57.41, 120.72, 0.47, 10.45, 0.58);
  for (let j = 0; j < 12; j++) rand(); // Preserve the garden seed after shortening the hedge.
  for (const s of sides) bead(s * 35.84, -3.763, 54.6, 4.4, 0.042, 5.76, 0xbba993, 34);

  for (let s of sides) {
    // Side walks along the edge of the library courts.
    for (let z of [72.42, 96.89, 111.3]) lamp(s * 37.666, -3.75, z);
    for (let x of [41.43, 54.5, 67.8, 81, 93.3]) lamp(s < 0 && x === 93.3 ? -88.93 : x * s, -3.78, 35.36);
  }
}
