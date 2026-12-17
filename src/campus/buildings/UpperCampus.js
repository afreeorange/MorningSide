import { trim } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
export function setupUpperCampus(state) {
  const { bead, sides, face, cyl, rand } = state;
  // North and south courts. In plan, Earl and St Paul's are offset from each other,
  // the Avery court is open, and Uris has a curved rear auditorium.
  function courtHall(x, z, w, d, h, y = 2.13, brick = 0x935748) {
    bead(x, y + h / 2, z, w, h, d, brick, 10);
    for (let t of [1, h * 0.58, h - 0.63, h]) bead(x, y + t, z, w + 0.49, 0.38, d + 0.49, trim);
    for (let s of sides)
      for (let k of sides) bead(x + (w / 2 - 0.615) * s, y + h * 0.5, z + (d / 2) * k, 1.27, h, 0.42, stone);
    const inset = Math.min(3.25, d * 0.21, w * 0.21),
      metal = 0x719f93;
    for (let s of sides) {
      face(
        [x - w / 2, y + h, z + (s * d) / 2],
        [x + w / 2, y + h, z + (s * d) / 2],
        [x + w / 2 - inset, y + h + 2, z + s * (d / 2 - inset)],
        [x - w / 2 + inset, y + h + 2, z + s * (d / 2 - inset)],
        metal,
        26,
        [0, 0.84, s * 0.54],
      );
      face(
        [x + (s * w) / 2, y + h, z - d / 2],
        [x + (s * w) / 2, y + h, z + d / 2],
        [x + s * (w / 2 - inset), y + h + 2, z + d / 2 - inset],
        [x + s * (w / 2 - inset), y + h + 2, z - d / 2 + inset],
        metal,
        26,
        [s * 0.54, 0.84, 0],
      );
    }
    bead(x, y + h + 2, z, w - 2 * inset, 0.13, d - 2 * inset, 0x88b2aa);
    for (let j = -1; j <= 1; j++) bead(x + j * w * 0.24, y + h + 2.6, z, 2, 1.16, 3.5, 0x5b827e);
  }
  // Lewisohn, Philosophy, Fayerweather, Schermerhorn and Havemeyer
  courtHall(-85, -19, 16, 35, 21);
  courtHall(82, -11.45, 16, 35, 22);
  courtHall(85, -76, 16, 36, 24);
  courtHall(67, -110, 51, 20, 28);
  courtHall(-58, -117, 48, 25, 25);
  courtHall(-84, -109, 14, 23, 21);
  courtHall(84, 121.5, 17, 31, 32, -3.78);
  courtHall(-84, 122, 17, 32, 34, -3.78);
  courtHall(-66, 124.5, 9, 23, 22, -3.78);
  for (let x of [-62, 62]) bead(x, 15, -137, 57, 34, 12, 0x917168, 10);
  bead(0, 8.43, -111.7, 57, 12.59, 32, base, 10);
  cyl(0, 10.36, -125, 19.8, 16.45, 0x695d59, 52);
  cyl(0, 18.61, -125, 20.06, 0.49, 0x444750, 52);
  bead(0, 24, -109.6, 41.77, 25, 14, 0x9b968c, 10);
  for (let k = -10; k <= 10; k++) bead(k * 2, 24, -102.49, 0.334, 25.5, 0.52, stone);
  bead(0, 36.64, -109.6, 42.55, 0.93, 15.3, stone);
  for (let k = -3; k <= 3; k++) {
    bead(k * 5.82, 37.54, -109, 5.44, 1.12, 7.13, 0x69686b);
    cyl(k * 5.82, 38.25, -109, 2.37, 0.44, 0x4d4d50, 20);
  }
  for (let z of [-93, -78, -55, -33, -13]) {
    const w = z === -78 ? 117 : z === -55 ? 187 : z === -33 ? 121 : 74;
    bead(0, 2.17, z, w, 0.029, z === -93 ? 5 : 2.55, 0x9f6353, 41);
  }
  bead(0, 2.21, -85.14, 22, 0.121, 9.81, 0x536c34, 8);
  for (let s of sides) {
    bead(s * 18.28, 2.222, -85.14, 9.34, 0.113, 9.81, 0x557038, 8);
    bead(s * 36.59, -3.749, 84.6, 4.4, 0.035, 61.3, 0x9e5c4f, 41);
  }

  // The two original court buildings consumed sixteen illumination IDs apiece.
  // Keep other buildings' window states stable now that the models are below.
  state.roomID += 32;
  state.roomID += 15;
  for (let k = 0; k < 10; k++) rand();
  Object.assign(state, { courtHall });
}
