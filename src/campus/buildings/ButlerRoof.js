import { slate } from '../../config/colors.ts';
import { PI, sides } from '../../engine/math.js';
import { base, glass } from '../../config/colors.ts';
export function butlerRoof(geo) {
  const { tube, bead } = geo;
  // Butler's rooftop service court, raised skylights, reflected strips of glass and parapet
  geo.turn = PI;
  geo.off = [0, -3.78, 105];
  bead(0, 30.165, -14.271, 56.385, 0.255, 21.294, 0x7f898c);
  for (let s of sides) {
    bead(28 * s, 30.631, -14.237, 0.34, 1.089, 21.742, 0xa8bcb5);
    bead(0, 30.631, -14.237 + 10.47 * s, 56.56, 1.081, 0.361, 0xa8bcb5);
    for (let j = 0; j < 5; j++) {
      const x = (13.54 + 2.393 * (j % 2)) * s,
        z = -7.918 - 3.34 * j;
      bead(x, 30.83, z, 4.79, 1.214, 2.684, 0xabb4b7);
      bead(x, 31.493, z, 4.881, 0.157, 2.816, 0xdadbd4);
      for (let k = -2; k <= 2; k++) bead(x + 0.77 * k, 30.897, z + 1.375, 0.392, 0.76, 0.08, slate);
      tube([x, 31.412, z], [x * 0.317, 31.412, z], 0.152, 0.152, 0x849196, 7);
    }
    for (let q = -4; q < 5; q++) {
      let z = -15.03 + q * 1.961;
      bead(s * 23, 30.433, z, 6.721, 0.209, 1.66, 0x728995);
      for (let b of sides) bead(s * 23 + 1.2 * b, 30.568, z, 0.07, 0.08, 1.658, base);
    }
  }
  for (let [z, w, d, h] of [
    [-8.51, 9.42, 3.389, 1.68],
    [-13.1, 12.388, 4.78, 3.335],
    [-18.6, 8.92, 3.239, 2.01],
    [-22.36, 11.17, 2.716, 2.58],
  ]) {
    bead(0, 30.31 + h / 2, z, w, h, d, 0x9aa6a9);
    bead(0, 30.329 + h, z, w + 0.347, 0.207, d + 0.365, 0xe3e3d8);
  }
  geo.turn = 0;
  geo.off = [0, 0, 0];
}
