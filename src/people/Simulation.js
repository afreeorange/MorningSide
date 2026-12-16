import { min } from '../engine/math.js';
import { crossingRows, laneX, rowWidth } from '../people/Navigation.js';
import { finishMeeting } from './behaviors/Talking.js';
import { advance } from './behaviors/Walking.js';
import { joinAt } from './Collision.js';
import { animatePeople } from './Skeleton.js';
export function createSimulation(people) {
  const pose = new Float32Array(512 * 8);
  const through = people.filter((p) => p.route === 1),
    aisles = crossingRows.map((z) => people.filter((p) => p.route === 2 && p.z === z));
  for (let [i, p] of people.entries()) {
    p.id = i;
    p.step = p.phase;
    p.pace = p.route ? 1 : 0;
    p.chat = null;
    p.queued = 0;
    p.restUntil = -1e6;
    p.lost = 0;
    p.release = -1e6;
    p.origin = p.z;
    if (p.route !== 2) continue;
    p.lane = aisles[crossingRows.indexOf(p.z)];
    p.width = rowWidth(p.z);
    p.u = p.x * p.dir;
    p.stops = [];
    // Reserve each three-lane crossing independently. Distances below are in the travel direction.
    for (const sign of [-1, 1]) {
      const x = sign < 0 ? Math.abs(laneX(3, p.z)) : Math.abs(laneX(1, p.z));
      p.stops.push({ line: sign * x - 1.36, side: sign * p.dir });
    }
  }
  const conversations = [];
  const ctx = { through, aisles, conversations, headcount: 0 };
  let simTime = 0,
    simCount = -1;
  function update(t, headcount) {
    ctx.headcount = headcount;
    // Pre-roll the first frame so people arrive at the plaza with natural spacing.
    if (simCount < 0 || t < simTime || t > simTime + 1) {
      conversations.length = 0;
      for (const p of people) {
        p.lost = 0;
        p.release = p.restUntil = -1e6;
        p.chat = null;
        p.z = p.origin;
      }
      simTime = t - 24;
      for (const lane of aisles)
        for (const p of lane) {
          p.u = p.x * p.dir;
          p.pace = 1;
          p.step = p.phase;
        }
      while (t - simTime > 0.125) {
        advance(simTime, 0.125, ctx);
        simTime += 0.125;
      }
      if (t === 0 && headcount >= 2) {
        const lead = people[1];
        const places = [lead.stops[0].line - 1.78 * lead.speed, 10.42, -13.12, 15.29, -17.52, 7.65, 12.84];
        let i = 0;
        for (const q of lead.lane)
          if (q.id < headcount) {
            q.u = places[i++];
            q.pace = 1;
            q.queued = 0;
          }
      }
    } else if (headcount > simCount) {
      for (let i = simCount; i < headcount; i++) joinAt(people[i], simTime, ctx);
    }
    if (headcount < simCount) {
      for (let i = conversations.length - 1; i >= 0; i--) {
        const c = conversations[i];
        if (c.a.id >= headcount || c.b.id >= headcount) {
          finishMeeting(c, simTime);
          conversations.splice(i, 1);
        }
      }
    }
    simCount = headcount;
    while (t - simTime > 0.000001) {
      const dt = min(0.045, t - simTime);
      advance(simTime, dt, ctx);
      simTime += dt;
    }
    animatePeople(people, pose, headcount, t);
  }
  return { pose, update, conversations };
}
