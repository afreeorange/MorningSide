import { stone } from '../../config/colors.ts';
import { iron } from '../../config/colors.ts';
export function setupEntrances(state) {
  const { PI, sides, sconce, block, limestone, chalk, tube, T, cos, sin, rod, abs, oval, legend, frameAt } =
    state;
  // Library and court entrances, in the coordinate frames of their façades.
  state.off = [0, -3.78, 125];
  state.turn = PI;
  for (const s of sides) sconce(3.14 * s, 2.697, 0.407, 1.024);
  // Butler's bronze double doors, bronze transom screen and rosette surround.
  {
    const dark = 0x342f2e,
      gold = 0xebc684,
      cast = 0x524a42;
    block(0, 4.772, 1.022, 2.139, 1.331, 0.023, 0x44535a);
    for (let s of sides) {
      block(s * 1.348, 3.312, 1.052, 0.18, 4.528, 0.24, limestone);
      block(s * 1.432, 3.318, 1.154, 0.057, 4.557, 0.069, chalk);
      for (let k = 0; k < 10; k++) {
        const y = 1.291 + k * 0.448;
        tube([s * 1.651, y, 1.121], [s * 1.651, y, 1.171], 0.106, 0.072, limestone, 10, 26);
        for (let j = 0; j < 7; j++) {
          let a = (T * j) / 7;
          tube(
            [s * 1.651 + 0.057 * cos(a), y + 0.057 * sin(a), 1.149],
            [s * 1.651 + 0.057 * cos(a), y + 0.057 * sin(a), 1.179],
            0.028,
            0.013,
            chalk,
            5,
            26,
            false,
          );
        }
      }
      for (let x of [0.067, 1.165]) block(s * x, 2.496, 1.085, 0.083, 2.927, 0.092, cast);
      for (let h of [1.227, 1.739, 2.475, 3.062, 3.741, 3.907])
        block(0.604 * s, h, 1.083, 1.012, 0.044, 0.104, dark);
      block(0.776 * s, 2.465, 1.089, 0.045, 2.406, 0.083, dark);
      block(0.608 * s, 1.194, 1.085, 1.089, 0.182, 0.058, 0x557c76);
      rod([s * 0.142, 2.049, 1.204], [s * 0.142, 2.591, 1.204], 0.024, gold);
      for (let h of [2.051, 2.581]) rod([s * 0.142, h, 1.089], [s * 0.142, h, 1.205], 0.021, gold);
      block(s * 1.756, 5.589, 1.204, 0.252, 0.365, 0.274, limestone);
      for (let k = 0; k < 2; k++) block(s * (1.776 + k * 0.081), 5.656, 1.248, 0.077, 0.323, 0.223, chalk);
      block(s * 3.833, 1.463, 1.083, 2.612, 0.141, 0.746, limestone, 2);
      for (let k of sides) block(s * 3.833 + k * 0.886, 1.198, 1.109, 0.243, 0.432, 0.529, stone, 2);
    }
    for (let h of [3.972, 4.034, 4.087, 5.49]) block(0, h, 1.124, 2.474, 0.038, 0.165, cast);
    block(0, 5.602, 1.038, 2.788, 0.121, 0.292, limestone);
    for (let i = -6; i <= 6; i++)
      for (let j = 0; j < 8; j++) {
        const x = 0.156 * i + (j % 2 ? 0.078 : 0),
          y = 4.091 + j * 0.167;
        if (abs(x) > 0.978) continue;
        for (const s of sides) rod([x + s * 0.078, y, 1.073], [x, y + 0.136, 1.073], 0.013, iron, 4);
      }
    for (let i = -13; i <= 13; i++) oval(i * 0.143, 5.829, 1.334, 0.049, 0.068, 0.042, chalk, 6, 26, 3);
    legend('BUTLER', 0, 4.826, 1.123, 0.208, 0xffda87);
    legend('LIBRARY', 0, 4.555, 1.123, 0.208, 0xffda87);
  }
  state.off = [0, 0, -27.62];
  state.turn = 0;
  for (const s of sides) {
    block(3.327 * s, 9.386, -1.694, 1.823, 7.209, 3.447, limestone, 2);
    sconce(3.327 * s, 7.853, 0.029, 1.042);
  }
  state.off = [-69.85, 2.185, -48.19];
  state.turn = PI / 2;
  for (const s of sides) sconce(s * 1.71, 4.117, 13.498, 0.715);
  state.off = [48.45, 2.177, -21.93];
  state.turn = 0;
  for (let a of [0, PI])
    frameAt(0, 0, a, () => {
      for (let s of sides) sconce(1.25 * s, 1.734, 7.147, 0.417);
    });
  state.off = [65.5, 2.178, -41.68];
  state.turn = -PI / 2;
  for (const s of sides) sconce(s * 1.883, 3.295, 11.677, 0.693);
  for (const s of sides) {
    state.off = [s * 47.8, 2.21, 14.33];
    state.turn = (-s * PI) / 2;
    for (let k of sides) sconce(k * 1.488, 1.68, 2.177, 0.52);
  }
}
