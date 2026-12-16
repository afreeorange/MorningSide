import { T, cos, sin, sides } from '../../engine/math.js';
import { iron, patina } from '../../config/colors.ts';
export function lamps(geo) {
  const { tube, cyl, lathe, oval, bead, torus, bulbs } = geo;
  function lamp(x, y, z) {
    bulbs.push([x, y + 4.13, z]);
    lathe(
      x,
      y,
      z,
      [
        [0, 0.31],
        [0.16, 0.32],
        [0.2, 0.249],
        [0.55, 0.21],
        [0.62, 0.16],
        [0.9, 0.118],
        [3.36, 0.069],
        [3.44, 0.164],
        [3.54, 0.133],
        [3.74, 0.31],
        [3.82, 0.33],
      ],
      iron,
      12,
    );
    for (let h of [0.25, 0.65, 1.13, 3.25, 3.55]) cyl(x, y + h, z, h < 0.6 ? 0.25 : 0.15, 0.052, patina, 12);
    oval(x, y + 4.13, z, 0.324, 0.424, 0.324, 0xffedc3, 14, 13, 8);
    cyl(x, y + 4.51, z, 0.19, 0.092, iron, 12, 0.0, 0.08);
    cyl(x, y + 4.62, z, 0.048, 0.19, iron, 9);
  }
  // The verdigris lamps flank the library stair. Each has a sculpted profile and a crown of globes.
  function galleryLamp(x, z) {
    const copper = 0x48837c,
      aged = 0x34645f,
      edge = 0x71a394;
    let y = 6.537;
    bead(x, y + 0.43, z, 0.97, 0.868, 0.97, aged);
    bead(x, y + 0.099, z, 1.13, 0.195, 1.13, copper);
    for (let side of sides) bead(x + 0.491 * side, y + 0.51, z, 0.038, 0.48, 0.56, copper);
    lathe(
      x,
      y,
      z,
      [
        [0.81, 0.61],
        [0.91, 0.627],
        [1, 0.493],
        [1.09, 0.315],
        [1.24, 0.362],
        [1.37, 0.227],
        [1.51, 0.32],
        [1.66, 0.235],
        [1.771, 0.307],
        [1.87, 0.286],
        [2.07, 0.202],
        [2.19, 0.448],
        [2.23, 0.414],
        [2.33, 0.288],
        [2.523, 0.258],
        [2.708, 0.451],
        [2.764, 0.564],
        [2.92, 0.61],
        [3.13, 0.642],
      ],
      copper,
      28,
      26,
    );
    for (let [h, radius] of [
      [0.921, 0.591],
      [1.071, 0.397],
      [1.701, 0.31],
      [2.202, 0.454],
      [2.419, 0.288],
      [2.78, 0.613],
      [3.122, 0.681],
    ])
      torus(x, y + h, z, radius, 0.034, edge);
    for (let j = 0; j < 12; j++) {
      let a = (j * T) / 12,
        u = sin(a),
        v = cos(a);
      oval(x + u * 0.294, y + 1.553, z + v * 0.294, 0.127, 0.166, 0.137, aged, 8, 26);
      oval(x + u * 0.602, y + 2.9, z + v * 0.602, 0.072, 0.108, 0.083, edge, 7, 26);
      tube(
        [x + u * 0.276, y + 1.39, z + v * 0.276],
        [x + u * 0.473, y + 1.92, z + v * 0.473],
        0.061,
        0.044,
        edge,
        6,
        26,
      );
    }
    for (let j = 0; j <= 6; j++) {
      let u = sin((j * T) / 6) * 0.429,
        v = cos((j * T) / 6) * 0.429;
      if (j === 6) {
        u = 0;
        v = 0;
        cyl(x, y + 3.33, z, 0.087, 0.51, copper);
      }
      let t = y + (j === 6 ? 3.693 : 3.348);
      oval(x + u, t, z + v, 0.164, 0.176, 0.164, 0xfff8ea, 10, 13, 6);
    }
    bulbs.push([x, y + 3.49, z]);
  }

  return { lamp, galleryLamp };
}
