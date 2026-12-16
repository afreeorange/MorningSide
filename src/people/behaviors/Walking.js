import { abs } from '../../engine/math.js';
import { wrap } from '../../people/Navigation.js';
import { finishMeeting, tryMeeting } from './Talking.js';
import { canPass } from '../Collision.js';
export function advance(t, dt, ctx) {
  const { headcount, aisles, conversations } = ctx;
  for (let i = conversations.length - 1; i >= 0; i--) {
    const c = conversations[i];
    if (t >= c.end || c.a.id >= headcount || c.b.id >= headcount) {
      finishMeeting(c, t);
      conversations.splice(i, 1);
    }
  }
  // Check for a nearby partner before anyone reserves this time step.
  if (t >= 0)
    for (const lane of aisles)
      for (const p of lane) {
        if (p.id >= headcount || p.chat || p.restUntil > t) continue;
        for (const stop of p.stops) if (abs(p.u - stop.line) < 0.00001) tryMeeting(p, stop, t, ctx);
      }
  for (const lane of aisles) {
    for (const p of lane) {
      if (p.id >= headcount) continue;
      let gap = Infinity;
      for (const q of lane)
        if (q !== p && q.id < headcount) {
          const d = wrap(q.u - p.u, p.width * 2);
          if (d < gap) gap = d;
        }
      let move = p.chat ? 0 : Math.min(dt * p.speed, Math.max(0, gap - 1.21));
      for (const stop of p.stops) {
        if (p.u <= stop.line && p.u + move > stop.line) {
          const left = stop.line - p.u;
          if (!canPass(p, stop, t + left / p.speed, gap, ctx)) move = left;
        }
      }
      p.next = p.u + move;
      p.pace = move / (dt * p.speed);
      p.queued = move < 0.00001 ? p.queued + dt : 0;
      p.step += (move * 3.92) / p.s;
    }
    for (const p of lane) if (p.id < headcount) p.u = p.next >= p.width ? p.next - 2 * p.width : p.next;
  }
}
