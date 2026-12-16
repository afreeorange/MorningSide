import { clamp } from '../../engine/math.js';
export function ground(z) {
  return (
    2.16 * clamp((-z - 2) / 5.4, 0, 1) -
    2.16 * clamp((z - 2) / 5.4, 0, 1) -
    1.62 * clamp((z - 21.4) / 4.05, 0, 1) +
    3.6 * clamp((-z - 19) / 9, 0, 1)
  );
}
