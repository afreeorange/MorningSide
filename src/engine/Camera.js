import { cos, sin, max, clamp, cross, unit, up } from '../engine/math.js';
import { views, cameraOptions } from '../config/cameras.ts';
export function cameraFrame(canvas, { camera, yaw, tilt, zoom }, t) {
  const v = views[camera],
    a = cameraOptions.drift;
  const shift = v.drift * sin(t * 0.083 + 0.3) * a;
  let eye = [v.x + shift, v.y, v.z],
    az = v.yaw + yaw,
    pitch = v.pitch + tilt,
    fov = v.fov;
  if (camera < 2) {
    const reverse = camera === 1;
    eye[0] += (reverse ? -1 : 1) * 0.31 * sin(t * 0.057) * a;
    eye[1] += (reverse ? 0.17 : 0.21) * sin(t * 0.109) * a;
    eye[2] += (reverse ? -0.44 : 1.07) * cos(t * 0.085) * a;
    pitch += 0.004 * cos(t * 0.09) * a;
  }
  if (v.focus) az += eye[0] / v.focus;
  if (camera === 2) {
    const theta = yaw + v.yaw + v.drift * sin(t * 0.137 + 0.2) * a,
      alt = clamp(-v.pitch - tilt * 1.9, -0.18, 1.27);
    const radius = cameraOptions.orbitRadius;
    const elevation = Math.max(alt, 0.318 * Math.max(0, -cos(theta)) ** 2);
    eye = [
      v.x + sin(theta) * cos(elevation) * radius,
      v.y + 0.92 * (1 - 1 / zoom) + sin(elevation) * radius,
      v.z + cos(theta) * cos(elevation) * radius,
    ];
    az = -theta;
    pitch = -elevation;
  }
  if (camera === 3 || camera === 4) eye[1] += 0.3 * sin(t * (camera === 3 ? 0.09 : 0.095)) * a;
  let f = [sin(az) * cos(pitch), sin(pitch), -cos(az) * cos(pitch)],
    r = unit(cross(f, up)),
    u = cross(r, f);
  let aspect = canvas.width / canvas.height,
    h = (fov * max(1, 0.72 / aspect)) / zoom,
    w = h * aspect;
  return { eye, f, r, u, w, h };
}
