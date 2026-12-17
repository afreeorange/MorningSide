export function setupSimulation(state) {
  const {
    laneX,
    through,
    zAt,
    conversations,
    finishMeeting,
    aisles,
    abs,
    tryMeeting,
    wrap,
    min,
    north,
    walkingTime,
    track,
    max,
    people,
    clamp,
    PI,
    ground,
    performanceFor,
    pose,
    sin,
  } = state;
  function canPass(p, line, t, leaderGap) {
    // Do not reserve more places than will fit between the two crossings.
    if (leaderGap < 1.26) return false;
    if (line === p.stops[0]) {
      let n = 0;
      for (const q of p.lane)
        if (q.id < state.headcount && q !== p && q.u > line.line && q.u <= p.stops[1].line) n++;
      const space = p.stops[1].line + Math.abs(laneX(1, p.z)) - 1.21;
      if (n * 1.21 > space) return false;
    }
    for (const q of through) {
      if (Math.sign(q.x) !== line.side || q.id >= state.headcount) continue;
      const x = laneX(q.x, p.z) * p.dir;
      const eta = (x - line.line) / p.speed;
      const dz = Math.abs(zAt(q, t + eta) - p.z);
      if (dz < 1.68) return false;
    }
    return true;
  }
  function advance(t, dt) {
    for (let i = conversations.length - 1; i >= 0; i--) {
      const c = conversations[i];
      if (t >= c.end || c.a.id >= state.headcount || c.b.id >= state.headcount) {
        finishMeeting(c, t);
        conversations.splice(i, 1);
      }
    }
    // Check for a nearby partner before anyone reserves this time step.
    if (t >= 0)
      for (const lane of aisles)
        for (const p of lane) {
          if (p.id >= state.headcount || p.chat || p.restUntil > t) continue;
          for (const stop of p.stops) if (abs(p.u - stop.line) < 0.00001) tryMeeting(p, stop, t);
        }
    for (const lane of aisles) {
      for (const p of lane) {
        if (p.id >= state.headcount) continue;
        let gap = Infinity;
        for (const q of lane)
          if (q !== p && q.id < state.headcount) {
            const d = wrap(q.u - p.u, p.width * 2);
            if (d < gap) gap = d;
          }
        let move = p.chat ? 0 : Math.min(dt * p.speed, Math.max(0, gap - 1.21));
        for (const stop of p.stops) {
          if (p.u <= stop.line && p.u + move > stop.line) {
            const left = stop.line - p.u;
            if (!canPass(p, stop, t + left / p.speed, gap)) move = left;
          }
        }
        p.next = p.u + move;
        p.pace = move / (dt * p.speed);
        p.queued = move < 0.00001 ? p.queued + dt : 0;
        p.step += (move * (p.act === 4 ? 3.34 : 3.92)) / p.s;
      }
      for (const p of lane)
        if (p.id < state.headcount) p.u = p.next >= p.width ? p.next - 2 * p.width : p.next;
    }
  }
  // A slider addition must not relocate someone who is already visible.
  // A new arrival starts clear of reserved crossings and everyone in its lane.
  function joinAt(p, t) {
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
  let simTime = 0,
    simCount = -1;
  function update(t) {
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
        advance(simTime, 0.125);
        simTime += 0.125;
      }
      if (t === 0 && state.headcount >= 2) {
        const lead = people[1];
        const places = [lead.stops[0].line - 1.78 * lead.speed, 10.42, -13.12, 15.29, -17.52, 7.65, 12.84];
        let i = 0;
        for (const q of lead.lane)
          if (q.id < state.headcount) {
            q.u = places[i++];
            q.pace = 1;
            q.queued = 0;
          }
      }
    } else if (state.headcount > simCount) {
      for (let i = simCount; i < state.headcount; i++) joinAt(people[i], simTime);
    }
    if (state.headcount < simCount) {
      for (let i = conversations.length - 1; i >= 0; i--) {
        const c = conversations[i];
        if (c.a.id >= state.headcount || c.b.id >= state.headcount) {
          finishMeeting(c, simTime);
          conversations.splice(i, 1);
        }
      }
    }
    simCount = state.headcount;
    while (t - simTime > 0.000001) {
      const dt = min(0.045, t - simTime);
      advance(simTime, dt);
      simTime += dt;
    }
    for (let i = 0; i < state.headcount; i++) {
      const p = people[i];
      let { x, z, route, dir, heading, sit, speed, s, phase } = p;
      let gait = phase,
        walk = 0,
        slope = 0;
      let localGround;
      if (route === 3) {
        const lane = z,
          sign = x,
          span = 22.96;
        const d = wrap(t * speed + (lane === 1 ? 14 : 32) + (sign === 1 ? 5 : 0), span * 2);
        const u = 23.21 + min(d, 2 * span - d),
          motion = d < span ? 1 : -1;
        const rise = (v) => 4.32 * clamp((v - 35.405) / 8.52, 0, 1);
        x = u * sign;
        z = 14.4 + 0.634 * lane;
        heading = (sign * motion * PI) / 2;
        localGround = -2.126 + rise(u);
        slope = (motion * (rise(u + 0.31) - rise(u - 0.31))) / 0.62;
        gait = (t * speed * 3.92) / s + phase;
        walk = 1;
      } else if (route === 1) {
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
      pose[social + 4] = p.act;
      pose[social + 5] = p.act === 7 && state.headcount > i + 1 ? 1 : 0;
      if (p.seat !== null) localGround = p.seat - 0.11 * s;
      if (p.act === 7 || p.act === 8) localGround = -3.707;
      let y =
        (localGround ?? ground(z)) + (sit ? -0.66 * s : 0) + 0.039 * walk * (abs(sin(gait)) - 0.73) + 0.005;
      if (p.act === 4) y += 0.103 * walk * abs(sin(gait));
      if (slope) y += 0.045;
      if (z > 120) y += clamp((z - 120) / 3.38, 0, 1) * 0.989;
      pose.set([x, y, z, heading, s, gait, walk, slope], (i + 1) * 8);
    }
  }
  Object.assign(state, { update });
}
