import { abs, max, min } from '../engine/math.js';
import { north, track, laneX, wrap, walkingTime, zAt } from '../people/Navigation.js';
export function canPass(p, line, t, leaderGap, { through, headcount }) {
  // Do not reserve more places than will fit between the two crossings.
  if (leaderGap < 1.26) return false;
  if (line === p.stops[0]) {
    let n = 0;
    for (const q of p.lane) if (q.id < headcount && q !== p && q.u > line.line && q.u <= p.stops[1].line) n++;
    const space = p.stops[1].line + Math.abs(laneX(1, p.z)) - 1.21;
    if (n * 1.21 > space) return false;
  }
  for (const q of through) {
    if (Math.sign(q.x) !== line.side || q.id >= headcount) continue;
    const x = laneX(q.x, p.z) * p.dir;
    const eta = (x - line.line) / p.speed;
    const dz = Math.abs(zAt(q, t + eta) - p.z);
    if (dz < 1.68) return false;
  }
  return true;
}
export // A slider addition must not relocate someone who is already visible.
// A new arrival starts clear of reserved crossings and everyone in its lane.
function joinAt(p, t, { through, aisles }) {
  if (p.route === 2) {
    const desired = p.x * p.dir;
    let best = -1;
    for (let i = 0; i < 200; i++) {
      const u = wrap(desired + p.width + i * 0.618033989 * 2 * p.width, 2 * p.width) - p.width;
      if (p.stops.some((stop) => u > stop.line - 0.15 && u < stop.line + 4.95)) continue;
      let gap = Infinity;
      for (const q of p.lane)
        if (q.id < p.id) {
          const d = abs(u - q.u);
          gap = min(gap, 2 * p.width - d, d);
        }
      if (gap > best) {
        best = gap;
        p.u = u;
      }
      if (best > 2.1) break;
    }
    p.pace = 1;
    p.step = p.phase;
  } else if (p.route === 1) {
    const orig = p.z;
    let best = -1;
    for (let i = 0; i < 84; i++) {
      const tryZ = orig + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.171;
      const z = north + wrap(tryZ - north + walkingTime(p, t) * p.dir * p.speed, track);
      let gap = 12;
      for (const q of through)
        if (q.id < p.id && q.x === p.x) {
          const d = abs(zAt(q, t) - z);
          gap = min(gap, d, track - d);
        }
      if (gap < 2.3) continue;
      for (const lane of aisles) {
        const row = lane[0].z;
        if (abs(row - z) > 9) continue;
        for (const q of lane)
          if (q.id < p.id) {
            const stop = q.stops[Math.sign(p.x) === q.dir ? 1 : 0];
            if (q.u <= stop.line) continue;
            const dx = laneX(p.x, row) * q.dir - q.u;
            if (dx < -1.73 || dx > 5.1) continue;
            const dz = abs(z + (max(0, dx) / q.speed) * p.speed * p.dir - row);
            gap = min(gap, dz);
          }
      }
      if (gap > best) {
        p.z = tryZ;
        best = gap;
      }
      if (gap >= 1.85) break;
    }
  }
}
