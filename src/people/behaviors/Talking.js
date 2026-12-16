import { PI, cos, sin, abs, max, clamp } from '../../engine/math.js';
import { track, smoothRange, laneX, wrap, zAt } from '../../people/Navigation.js';
import { population } from '../../config/people.ts';
const talk = population.talking;
export function finishMeeting(c, t) {
  const { a, b } = c;
  if (b.release > t) {
    b.lost -= b.release - t;
    b.release = t;
  }
  a.chat = b.chat = null;
  a.restUntil = b.restUntil = t + talk.cooldownSeconds;
}
export function tryMeeting(a, stop, t, { through, aisles, conversations, headcount }) {
  if (!talk.enabled || talk.probability <= 0) return;
  if (a.chat || t < a.restUntil || a.z > 26.1 || a.z < -16.5 || a.queued > 2.4) return;
  // Talk only to the student actually arriving in the lane next to us.
  const key = stop.side * (stop === a.stops[0] ? 3 : 1);
  for (const b of through) {
    if (b.id >= headcount || b.x !== key || b.chat || t < b.restUntil) continue;
    const z = zAt(b, t),
      ahead = (a.z - z) * b.dir;
    if (ahead < -0.06 || ahead > 0.375) continue;
    const x = laneX(key, z),
      ax = stop.line * a.dir;
    if (Math.hypot(ax - x, z - a.z) > 1.52) continue;
    // Keep a clear lane behind the pair and protect crossings already entered.
    const duration =
      talk.minSeconds +
      (Math.max(talk.minSeconds, talk.maxSeconds) - talk.minSeconds) *
        (0.5 + 0.5 * sin(a.phase + b.phase + 1.63 * t));
    let safe = true;
    for (const q of through)
      if (q !== b && q.id < headcount && q.x === key) {
        const behind = wrap((z - zAt(q, t)) * b.dir, track);
        if (behind < duration * b.speed + 1.78) {
          safe = false;
          break;
        }
      }
    if (!safe) continue;
    for (const row of aisles) {
      if (!safe) break;
      if (abs(row[0].z - z) > 8.5) continue;
      for (const q of row) {
        if (q === a || q.id >= headcount) continue;
        const gate = q.stops[stop.side === q.dir ? 1 : 0];
        if (q.u <= gate.line) continue;
        const dx = laneX(key, q.z) * q.dir - q.u;
        if (dx < -1.22 || dx > 5.1) continue;
        const dz = z + max(0, dx / q.speed - duration) * b.speed * b.dir - q.z;
        if (abs(dz) < 1.76) {
          safe = false;
          break;
        }
      }
    }
    if (!safe) continue;
    for (const q of through) {
      if (q === b || q.id >= headcount || Math.sign(q.x) !== stop.side) continue;
      const eta = (laneX(q.x, a.z) * a.dir - stop.line) / a.speed;
      if (abs(zAt(q, t + duration + 0.78 + eta) - a.z) < 1.92) {
        safe = false;
        break;
      }
    }
    if (!safe) continue;
    // One consistent probability draw per encounter, independent of frame rate.
    const chance = Math.abs(sin(17 * a.phase + 71 * b.phase + Math.floor(t / 10)) * 43758.54) % 1;
    if (chance >= talk.probability) return;
    const chat = { a, b, start: t, end: t + duration, ax, x, z };
    a.chat = b.chat = chat;
    b.lost += duration;
    b.release = chat.end;
    conversations.push(chat);
    return;
  }
}
export function performanceFor(p, t, x, z, heading) {
  const c = p.chat;
  if (!c) return [heading, 0, 0, 0, 0];
  const first = c.a === p;
  const dx = (first ? c.x : c.ax) - x,
    dz = (first ? c.z : c.a.z) - z;
  const age = max(0, t - c.start),
    left = max(0, c.end - t);
  const blend = smoothRange(age, 0, 0.38) * smoothRange(left, 0, 0.42);
  const delta = Math.atan2(dx, dz) - heading;
  const face = heading + Math.atan2(sin(delta), cos(delta)) * blend;
  // Alternate a short greeting, an answer and an acknowledgement.
  const u = age / (c.end - c.start);
  const turn = (first ? 1 : -1) * sin((u - 0.065) * PI * 2.65);
  const speak = blend * smoothRange(turn, 0.02, 0.49);
  const listen = blend * smoothRange(-turn, 0, 0.55);
  const gesture = speak * (0.8 + 0.2 * sin(age * 9.6 + p.phase));
  const tilt =
    blend * clamp((p.s - (first ? c.b : c.a).s) * 0.95, -0.13, 0.13) +
    listen * (0.076 + 0.093 * sin(age * 9.9)) +
    0.042 * speak * sin(age * 6);
  const mouth = speak * (0.55 + 0.45 * sin(age * 22.4 + sin(age * 13)));
  return [face, blend, gesture * talk.gesture, tilt * talk.nod, mouth];
}
