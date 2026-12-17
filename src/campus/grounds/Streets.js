import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { glass } from '../../config/colors.ts';
export function setupStreets(state) {
  const { sides, bead, courtHall, abs, cos, sin, ivory } = state;
  // W 114th Street, Broadway and Amsterdam Avenue around the central campus block.
  for (const s of sides) {
    bead(s * 102.73, -3.962, 16, 12.4, 0.31, 311, 0x54575a, 26);
    for (let x of [97.22, 108.27]) bead(x * s, -3.81, 16, 0.164, 0.15, 305, 0xbbb5aa);
    for (let j = -24; j < 24; j++)
      if (s > 0 || j !== 0) bead(s * 102.8, -3.795, 40 + j * 6, 0.127, 0.024, 2.24, 0xe7bc77);
    for (let j = 0; j < 12; j++)
      bead(
        s * (97.88 + 0.898 * j),
        s < 0 ? -3.803 : -3.779,
        40,
        0.514,
        s < 0 ? 0.014 : 0.042,
        5.51,
        0xe0d9c9,
      );
    for (let z of [23, 58]) courtHall(s * 121.1, z, 23.5, 23, 26, -3.87);
    bead(s * 141.48, -3.796, 40, 65, 0.045, 12.97, 0x6d6b69);
    for (let j = -6; j <= 6; j++)
      for (let i = 0; i < 4; i++) {
        let z = 23.48 * j + 10.55,
          x = s * (149.1 + i * 30);
        if (abs(z - 40) < 13.5) continue;
        let h = 17 + 9 * cos(j * 54.45 + i * 31.2 + s) + 8 * sin(i - j);
        bead(x, h / 2 - 4, z, 29.01, h, 22.9, 0x9a7565, 10);
        bead(x, h - 3.983, z, 29.21, 0.213, 23.08, 0x91847b);
        bead(x, h - 3.14, z, 12.91, 1.7, 11.6, 0x766a64);
        for (let k = -1; k <= 1; k++) bead(x + 4.94 * k, h - 2.154, z + 6, 2.82, 2.4, 3.33, 0xb6a99e);
      }
    for (let j = 0; j < 12; j++) {
      let z = -85 + j * 12.3;
      if (abs(z - 40) < 12) continue;
      bead(99.45 * s, -3.35, z, 1.74, 0.91, 3.54, j % 2 ? 0x314153 : 0x89827a);
      bead(99.45 * s, -2.738, z - 0.2, 1.51, 0.42, 1.94, 0x4b555b);
    }
  }
  bead(0, -3.713, 169.07, 192, 0.081, 7.2, 0x696665);
  for (const s of sides)
    for (let j = -23; j <= 23; j++) bead(4 * j, -3.661, 169.1 + s * 2.76, 2.2, 0.023, 0.115, 0xe6d7b6);
  // Rear Butler stacks, stepped setbacks and parapet enclosing the service court.
  bead(0, 6.39, 153.26, 80.94, 20.38, 18.16, stone, 10);
  bead(0, 16.68, 153.26, 81.38, 0.398, 18.44, trim);
  bead(0, 18.72, 154.78, 63.22, 4.87, 14.01, ivory, 2);
  bead(0, 21.68, 154.34, 57.26, 8.27, 8.29, stone, 2);
  bead(0, 25.934, 154.34, 57.75, 0.394, 8.69, base);
  for (let j = -11; j <= 11; j++) {
    bead(j * 2.518, 22.967, 158.59, 1.21, 2.19, 0.313, glass, 3);
    bead(j * 2.518, 21.814, 158.59, 1.54, 0.162, 0.528, trim);
    if (j % 2 === 0) bead(j * 2.455, 26.62, 154.43, 2.99, 1.12, 3.65, 0x97a19f);
  }
  for (const s of sides) {
    bead(40.183 * s, 16.84, 153.11, 0.477, 0.923, 18.34, stone);
    bead(35.82 * s, 17.016, 151.74, 5.33, 0.574, 12.04, 0x708780);
    for (let k = 0; k < 9; k++) bead(35.82 * s, 17.34, 146.42 + 1.32 * k, 5.51, 0.083, 0.122, trim);
  }
}
