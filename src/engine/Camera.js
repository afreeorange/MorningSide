import { cameraOptions } from '../config/cameras.ts';
export function setupCamera(state) {
  const { sin, cos, PI, clamp, max, canvas } = state;
  function cameraPose(t) {
    let drift = cameraOptions.drift * sin(t * 0.083 + 0.3),
      side = state.reverse ? -1 : 1;
    let eye = [
      side * (1.18 * drift + 0.31 * sin(t * 0.057)),
      state.reverse ? 8.47 + 0.17 * sin(t * 0.109) : 6.55 + 0.21 * sin(t * 0.109),
      state.reverse ? -17.55 - 0.44 * cos(0.085 * t) : 29.05 + 1.07 * cos(0.085 * t),
    ];
    let az = (state.reverse ? PI : 0) + state.yaw - (side * eye[0]) / (state.reverse ? 22 : 38),
      pitch = (state.reverse ? -0.137 : 0.085) + state.tilt + 0.004 * cos(t * 0.09);
    let fov = state.reverse ? 0.401 : 0.452;
    if (state.camera === 2) {
      const theta = state.yaw + 0.29 * sin(t * 0.137 + 0.2),
        alt = clamp(0.139 - state.tilt * 1.9, -0.18, 1.27);
      const radius = 8.08;
      const elevation = Math.max(alt, 0.318 * Math.pow(Math.max(0, -cos(theta)), 2));
      eye = [
        sin(theta) * cos(elevation) * radius,
        2.36 + 0.92 * (1 - 1 / state.zoom) + sin(elevation) * radius,
        cos(theta) * cos(elevation) * radius,
      ];
      az = -theta;
      pitch = -elevation;
      fov = 0.392;
    }
    if (state.camera === 3) {
      eye = [drift * 1.45, 11.72 + 0.3 * sin(t * 0.09), -22.36];
      az = PI + state.yaw + eye[0] / 62;
      pitch = -0.161 + state.tilt;
      fov = 0.421;
    }
    if (state.camera === 4) {
      eye = [drift * 1.75, 2.25 + 0.3 * sin(t * 0.095), 74.7];
      az = state.yaw - eye[0] / 96;
      pitch = 0.127 + state.tilt;
      fov = 0.278;
    }
    if (state.camera === 5) {
      eye = [drift * 2.7, 88, 98];
      az = state.yaw - eye[0] / 108;
      pitch = -0.579 + state.tilt;
      fov = 0.419;
    }
    if (state.camera === 6) {
      eye = [drift * 2, 113, -32];
      az = PI + state.yaw + eye[0] / 108;
      pitch = -0.739 + state.tilt;
      fov = 0.407;
    }
    if (state.camera === 7) {
      eye = [11.04 + 0.315 * drift, 7.41, -16.24];
      az = -2.278 + state.yaw;
      pitch = -0.115 + state.tilt;
      fov = 0.336;
    }
    if (state.camera === 8 || state.camera === 9) {
      const s = state.camera === 8 ? -1 : 1;
      eye = [-s * (-0.36 + 0.821 * cos(t * 0.062)), -2.07 + 0.044 * sin(t * 0.131), 40 + 0.171 * drift];
      az = s * PI * 0.5 + state.yaw - 0.003 * s * drift;
      pitch = 0.118 + state.tilt + 0.003 * cos(0.107 * t);
      fov = 0.538;
    }
    if (state.camera === 10 || state.camera === 11) {
      const s = state.camera === 10 ? -1 : 1;
      eye = [s * (6.32 + 0.67 * sin(t * 0.091)), 5.319 + 0.14 * cos(t * 0.124), 22.419 + 0.41 * drift];
      az = s * 1.217 + state.yaw;
      pitch = 0.071 + state.tilt;
      fov = 0.551;
    }
    if (state.camera === 12) {
      eye = [-89.14 + 1.37 * drift, -2.01 + 0.047 * sin(t * 0.6), 40 + 0.11 * drift];
      az = PI * 0.5 + state.yaw;
      pitch = 0.107 + state.tilt;
      fov = 0.561;
    }
    if (state.camera === 13) {
      eye = [-109.14, -1.991, 40 + 0.58 * drift];
      az = PI * 0.5 + state.yaw - 0.037 * drift;
      pitch = 0.118 + state.tilt;
      fov = 0.452 * max(1, 1.68 / max(0.72, canvas.width / canvas.height));
    }
    if (state.camera === 24 || state.camera === 25) {
      const s = state.camera === 24 ? -1 : 1;
      eye = [-101.38, -0.824, 40 + s * 6.53 + drift * 0.21];
      az = PI / 2 + Math.atan2(40 + s * 8.57 - eye[2], 6.32) + state.yaw;
      pitch = 0.129 + state.tilt;
      fov = 0.472;
    }
    if (state.camera === 26) {
      eye = [-99.53, -2.09, 39.78 + 0.17 * drift];
      az = PI / 2 + 0.01 + state.yaw;
      pitch = 0.139 + state.tilt;
      fov = 0.487;
    }
    if (state.camera === 14) {
      eye = [0, 131, 26];
      az = state.yaw;
      pitch = -PI / 2 + 0.00001 + clamp(state.tilt, 0, 0.16);
      fov =
        (0.66 * max(1, (0.782 * canvas.height) / canvas.width)) /
        max(1, (0.72 * canvas.height) / canvas.width);
    }
    if (state.camera === 15) {
      eye = [23.57 + 0.27 * drift, -0.055, 21.63 + 0.11 * drift];
      az = 1.033 + state.yaw;
      pitch = -0.24 + state.tilt;
      fov = 0.357;
    }
    if (state.camera === 16) {
      eye = [18 + 0.42 * drift, -1.786, 68.72];
      az = PI + state.yaw;
      pitch = -0.017 + state.tilt;
      fov = 0.455;
    }
    if (state.camera === 17) {
      eye = [13.03 + 0.27 * drift, -1.37, 30.63];
      az = 1.059 + state.yaw;
      pitch = -0.178 + state.tilt;
      fov = 0.361;
    }
    if (state.camera === 18) {
      eye = [16.67 + 0.35 * drift, -1.83, 59.79];
      az = PI + 0.124 + state.yaw;
      pitch = -0.231 + state.tilt;
      fov = 0.399;
    }
    if (state.camera === 19) {
      eye = [state.dogX + 1.92 + 0.293 * drift, -0.95, 20.37];
      az = -0.437 + state.yaw;
      pitch = -0.093 + state.tilt;
      fov = 0.388;
    }
    if (state.camera === 20) {
      eye = [state.tourX + 3.043 + 0.32 * drift, -1.51, 36.97];
      az = -0.411 + state.yaw;
      pitch = -0.112 + state.tilt;
      fov = 0.383;
    }
    if (state.camera === 21) {
      eye = [47.8 + 0.79 * drift, 19.25, 87];
      az = PI - 0.336 + state.yaw;
      pitch = -0.047 + state.tilt;
      fov = 0.453;
    }
    if (state.camera === 22) {
      eye = [63.25 + 0.35 * drift, -2.06, 119.26];
      az = PI + state.yaw + (eye[0] - 63.25) / 16;
      pitch = 0.103 + state.tilt;
      fov = 0.309;
    }
    if (state.camera === 23) {
      eye = [0.92 + 0.6 * drift, -1.162, 113.17];
      az = PI + state.yaw + eye[0] / 11.45;
      pitch = 0.068 + state.tilt;
      fov = 0.348;
    }
    if (state.camera >= 27 && state.camera <= 30) {
      const [x, y, z, tx, ty, tz, lens] = [
        [-49, 3.9, 83, -65.5, 6.3, 116, 0.442],
        [-33, -1.84, 108, -46.6, 2.8, 118, 0.535],
        [0, 4.4, 65, 0, 9, 125, 0.497],
        [-29, 8.5, 107, -16, 10.6, 125, 0.451],
      ][state.camera - 27];
      eye = [x + 0.43 * drift, y, z];
      az = Math.atan2(tx - eye[0], z - tz) + state.yaw;
      pitch = Math.atan2(ty - y, Math.hypot(tx - eye[0], z - tz)) + state.tilt;
      fov = lens * max(1, 1.47 / max(0.85, canvas.width / canvas.height));
    }
    return { eye, az, pitch, fov };
  }
  Object.assign(state, { cameraPose });
}
