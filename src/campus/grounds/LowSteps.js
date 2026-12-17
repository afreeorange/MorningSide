import { base } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
export function setupLowSteps(state) {
  const { clamp, box } = state;

  const sides = [-1, 1];
  // Upper terrace, central landing and College Walk
  function ground(z) {
    return (
      2.16 * clamp((-z - 2) / 5.4, 0, 1) -
      2.16 * clamp((z - 2) / 5.4, 0, 1) -
      1.62 * clamp((z - 21.4) / 4.05, 0, 1) +
      3.6 * clamp((-z - 16) / 7, 0, 1)
    );
  }
  function pave(a, b, y, w, c) {
    box(0, y - 0.7, (a + b) / 2, w, 1.4, b - a, c, 1);
  }
  function stairs(z, y, count, w, tread = 0.45) {
    for (let i = 0; i < count; i++) {
      let h = y + 0.18 * (i + 1),
        d = z - tread * i;
      box(0, h - 0.35, d - 0.5 * tread, w, 0.7, tread, 0xcdbfb0, 1);
      box(0, h - 0.037, d - 0.015, w, 0.074, 0.07, 0xe2d1bd, 1);
    }
  }
  pave(-145, -7.4, 2.16, 190, 0xd1bca7);
  pave(-2, 2, 0, 45, 0xc9b5a3);
  pave(7.4, 21.4, -2.16, 135, 0xd8cbb6);
  pave(25.45, 174, -3.78, 190, 0xad725c);
  stairs(7.4, -2.16, 12, 42);
  stairs(-2, 0, 12, 42);
  stairs(25.45, -3.78, 9, 130);
  stairs(-16, 2.16, 20, 27, 0.35);
  for (let s of sides) {
    box(s * 14.28, 3.84, -19.5, 1.56, 3.38, 7, base, 2);
    for (let z of [-16.3, -22.6]) {
      box(14.28 * s, 4.25, z, 1.7, 4.2, 1.4, stone, 2);
      box(14.28 * s, 6.4, z, 1.84, 0.26, 1.64, trim);
    }
    box(s * 14.28, 5.62, -19.5, 1.7, 0.26, 6.2, trim);
    box(46 * s, -0.8, 0.12, 50, 5.92, 15.05, base, 2);
    box(46 * s, 2.28, 0, 50.4, 0.24, 15.4, trim);
    box(s * 21.44, 2.61, -0.3, 0.95, 0.6, 15.5, stone, 2);
    for (let x of [18.1])
      for (let z of [-7.5, 7.5]) {
        box(s * x, ground(z) + 0.24, z, 0.72, 0.48, 0.72, base, 2);
        box(s * x, ground(z) + 0.52, z, 0.86, 0.1, 0.86, trim);
      }
    if (s > 0) for (let z of [-9, -15.9]) box(0, ground(z) + 0.007, z, 115, 0.012, 0.46, 0xdccbb1, 1);
  }

  Object.assign(state, { sides, ground });
}
