import { campusSettings } from '../config/campus.ts';
let seed = campusSettings.seed;
export function reseed(value) {
  seed = value >>> 0;
}
const PI = Math.PI,
  T = PI * 2,
  { cos, sin, sqrt, abs, max, min } = Math,
  clamp = (x, a, b) => max(a, min(b, x));
function rand(a = 0, b = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return a + ((b - a) * seed) / 4294967296;
}
const pick = (a) => a[Math.floor(rand(0, a.length))],
  add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul = (a, t) => [a[0] * t, a[1] * t, a[2] * t],
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  unit = (a) => mul(a, 1 / (Math.hypot(...a) || 1)),
  up = [0, 1, 0];
function color(c, t = 1) {
  return mul(typeof c === 'number' ? [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255] : c, t);
}
const sides = [-1, 1];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function matrix(eye, f, w, h, ortho = false) {
  let right = unit(cross(f, up)),
    u = unit(cross(right, f)),
    a = mul(right, 1 / w),
    b = mul(u, 1 / h),
    c = mul(f, ortho ? 1 / 178 : 1.000801),
    d = ortho ? [0, 0, 0] : f;
  return [
    a[0],
    b[0],
    c[0],
    d[0],
    a[1],
    b[1],
    c[1],
    d[1],
    a[2],
    b[2],
    c[2],
    d[2],
    -dot(a, eye),
    -dot(b, eye),
    -dot(c, eye) - (ortho ? 0 : 0.32016),
    ortho ? 1 : -dot(d, eye),
  ];
}
export {
  PI,
  T,
  cos,
  sin,
  sqrt,
  abs,
  max,
  min,
  clamp,
  pick,
  add,
  sub,
  mul,
  cross,
  unit,
  up,
  color,
  rand,
  sides,
  matrix,
};
