export function setupNavigation(state) {
  const { people, crossingRows, rowWidth, laneX, max, north, track } = state;
  const wrap = (v, l) => v - l * Math.floor(v / l);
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
  // A north/south pedestrian's clock excludes time spent talking. Future samples
  // use the same clock to check the path after a conversation ends.
  function walkingTime(p, t) {
    return t - p.lost + max(0, p.release - t);
  }
  function zAt(p, t) {
    return north + wrap(p.z - north + walkingTime(p, t) * p.dir * p.speed, track);
  }
  const conversations = [];
  Object.assign(state, { wrap, through, aisles, walkingTime, zAt, conversations });
}
