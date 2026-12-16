import { max, clamp } from '../engine/math.js';
const north = -31.47,
  south = 103.66,
  track = south - north;
const crossingRows = [
  -17.25, -14.82, -12.76, -10.46, -8.64, 9.02, 12.88, 18.13, 26.01, 31.04, 32.57, 37.61, 92.93,
];
function smoothRange(u, a, b) {
  u = clamp((u - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
}
function laneX(key, z) {
  const lane = Math.abs(key) - 1,
    sgn = Math.sign(key);
  let x = [2.58, 4.03, 5.48][lane];
  x += ([3.29, 6.58, 9.87][lane] - x) * (1 - smoothRange(z, -28.91, -25.18));
  x += ([5.33, 6.615, 7.88][lane] - x) * smoothRange(z, 25.76, 35.91);
  x += ([0.73, 3.46, 5.06][lane] - x) * smoothRange(z, 86.94, 100.92);
  return x * sgn;
}
const rowWidth = (z) => (z < 0 ? 18.94 : z < 21.4 ? 14.23 : z > 91 ? 32.42 : 36.94);
const wrap = (v, l) => v - l * Math.floor(v / l);
// A north/south pedestrian's clock excludes time spent talking. Future samples
// use the same clock to check the path after a conversation ends.
function walkingTime(p, t) {
  return t - p.lost + max(0, p.release - t);
}
function zAt(p, t) {
  return north + wrap(p.z - north + walkingTime(p, t) * p.dir * p.speed, track);
}
export { north, south, track, crossingRows, smoothRange, laneX, rowWidth, wrap, walkingTime, zAt };
