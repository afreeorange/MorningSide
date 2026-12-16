import { sides } from '../../engine/math.js';
import { stone, trim } from '../../config/colors.ts';
export function collegeWalk(geo) {
  const { bead, grass, hedge, lamp } = geo;
  // Long paths and limestone terrace in front of Butler
  bead(0, -3.744, 95.18, 16.3, 0.077, 10.33, stone, 1);
  for (let s of sides) {
    for (let x of [11.662, 18.538]) {
      bead(s * x, -3.156, 94.123, 6.51, 1.246, 0.633, stone, 2);
      bead(s * x, -2.499, 94.123, 6.711, 0.171, 0.778, trim, 2);
    }
    for (let j = 0; j < 3; j++) lamp(s * 8.28, -3.755, 91.116 + j * 4.58);
    for (let k = 0; k < 2; k++) {
      const x = s * (18 + 14 * k);
      bead(x, -3.71, 99.54, 12.2, 0.124, 4.72, 0x548438, 8);
    }
  }

  for (let s of sides) {
    let x = 45.41 * s;
    bead(x, -3.722, 56.68, 17.745, 0.128, 6.248, 0x6b893c, 8);
    for (let i = 0; i < 3; i++) {
      let X = s * (38.53 + i * 4.66);
      bead(X, -3.71, 86.15, 4.49, 0.116, 10.07, 0x638141, 8);
    }
  }
  bead(-51.91, 2.632, 108.37, 19.78, 12.83, 23.643, 0xaaa89c, 2);
  bead(-51.6, 2.294, 96.48, 18.914, 10.678, 0.345, 0x27474d);
  bead(-51.92, 9.281, 108.37, 20.2, 0.672, 23.96, trim, 2);
  bead(-53.018, 10.291, 113, 17.841, 1.516, 13.78, 0xa39988);
  for (let i = 0; i < 13; i++) {
    bead(-60.49 + 1.484 * i, 2.36, 96.223, 0.102, 10.769, 0.121, 0x647c7e);
    if (i % 2 === 0)
      for (let j = 0; j < 3; j++)
        bead(-60.34 + 1.484 * i, 9.772, 98.31 + j * 2.27, 1.445, 0.254, 1.731, 0x768896);
  }
  for (let i = 0; i < 7; i++) bead(-51.596, -2.41 + 1.56 * i, 96.199, 18.86, 0.134, 0.127, 0x819593);
  for (let i = 0; i < 8; i++) {
    bead(49.38, -3.715, 93.978 + i * 0.071, 13.46, 0.136, 0.066, 0x6c8749);
  }
  for (let x of [39.357, 54.12]) hedge(x, 105.17, 0.533, 21.1, 0.64);
  grass(46.684, 105.075, 13.176, 19.472);
  for (let s of sides) {
    // Side walks along the edge of the library courts.
    for (let z of [52.42, 76.89, 91.3]) lamp(s * 37.666, -3.75, z);
    for (let x of [40.487, 50.337, 60.187]) lamp(x * s, -3.78, 29.884);
  }
}
