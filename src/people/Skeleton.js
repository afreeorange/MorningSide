import { PI, sin, abs, clamp } from '../engine/math.js';
import { ground } from '../campus/grounds/elevation.js';
import { laneX, walkingTime, zAt } from '../people/Navigation.js';
import { performanceFor } from './behaviors/Talking.js';
export function animatePeople(people, pose, headcount, t) {
  for (let i = 0; i < headcount; i++) {
    const p = people[i];
    let { x, z, route, dir, heading, sit, speed, s, phase } = p;
    let gait = phase,
      walk = 0,
      slope = 0;
    if (route === 1) {
      z = zAt(p, t);
      x = laneX(p.x, z);
      const dx = (laneX(p.x, z + 0.08) - laneX(p.x, z - 0.08)) / 0.16;
      heading = Math.atan2(dx * dir, dir);
      slope = ((ground(z + 0.38) - ground(z - 0.38)) * dir) / 0.76;
      gait = (walkingTime(p, t) * speed * 3.92) / s + phase;
      walk = t < p.release ? 0 : 1;
    } else if (route === 2) {
      x = p.dir * p.u;
      heading = (dir * PI) / 2;
      gait = p.step;
      walk = clamp(p.pace, 0, 1);
    }
    const social = (i + 257) * 8;
    if (p.chat) {
      const [yaw, blend, gesture, tilt, mouth] = performanceFor(p, t, x, z, heading);
      heading = yaw;
      walk = 0;
      pose[social] = blend;
      pose[social + 1] = gesture;
      pose[social + 2] = tilt;
      pose[social + 3] = mouth;
    } else pose.fill(0, social, social + 4);
    let y = ground(z) + (sit ? -0.66 * s : 0) + 0.039 * walk * (abs(sin(gait)) - 0.73) + 0.005;
    if (slope) y += 0.045;
    if (z > 100) y += clamp((z - 100) / 3.38, 0, 1) * 0.989;
    pose.set([x, y, z, heading, s, gait, walk, slope], (i + 1) * 8);
  }
}
