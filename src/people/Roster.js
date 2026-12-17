import { population } from '../config/people.ts';
export function setupRoster(state) {
  const { clamp, sides, rand, person, PI, roster, abs, stitch, cuts, mesh } = state;
  const north = -26.47,
    south = 123.66,
    track = south - north;
  const crossingRows = [
    -15.57, -14.18, -12.76, -10.46, -8.64, 9.02, 12.88, 18.13, 31.34, 38.78, 41.22, 48.66, 115.03,
  ];
  function smoothRange(u, a, b) {
    u = clamp((u - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
  }
  function laneX(key, z) {
    const lane = Math.abs(key) - 1,
      sgn = Math.sign(key);
    let x = [2.58, 4.03, 5.48][lane];
    x += ([3.29, 6.58, 9.87][lane] - x) * (1 - smoothRange(z, -23.91, -20.18));
    x += ([4.15, 5.34, 6.45][lane] - x) * smoothRange(z, 26.7, 37.2);
    x += ([0.73, 3.46, 5.06][lane] - x) * smoothRange(z, 108.94, 120.92);
    return x * sgn;
  }
  for (let side of sides) {
    const start = rand(0, track / 11);
    for (let j = 0; j < 11; j++) {
      for (let lane = 0; lane < 3; lane++) {
        const z = north + ((start + (j * track) / 11 + rand(-1.18, 1.18) + track) % track);
        person(
          side * (lane + 1),
          z,
          1,
          side,
          false,
          0,
          population.walking.throughSpeed + 0.046 * side,
          j % 4 === 1 ? 5 : 0,
        );
      }
    }
    // Paired seats leave the through lanes clear.
    for (let [x, z, job] of [
      [7.84, 5.12, 1],
      [12, 3.8, 3],
      [10.85, -6.05, 2],
      [7.52, -17.68, 1],
    ]) {
      for (let j = 0; j < 2; j++)
        person(side * (x + 0.966 * j), z, 0, 1, true, rand(-0.16, 0.16), 0, j ? (job % 3) + 1 : job);
    }
    for (let j = 0; j < 2; j++) {
      person(
        side * 27.58,
        19.216 + (j - 0.5) * 0.936,
        0,
        1,
        true,
        (-side * PI) / 2,
        0,
        j === 0 ? 1 : 2,
        -1.497,
      );
    }
    for (let j = 0; j < 2; j++) {
      person(
        side * 27.58,
        9.677 + (j - 0.5) * 0.936,
        0,
        1,
        true,
        (-side * PI) / 2,
        0,
        j === 0 ? 3 : 1,
        -1.497,
      );
    }
    for (let j = 0; j < 2; j++)
      person(side * 34.51, 76 + (j - 0.5) * 0.936, 0, 1, true, (side * PI) / 2, 0, j === 0 ? 2 : 3, -3.153);
    person(side * 11.2, 1.45, 0, 1, false, PI + 0.58 * side, 0, 9);
    person(side * 12.36, 1.45, 0, 1, false, (-side * PI) / 2, 0, 3);
    if (side > 0) {
      person(14, 76, 0, 1, false, PI / 2, 0, 7);
      person(22, 76, 0, 1, false, -PI / 2, 0, 8);
    } else {
      person(-12.45, 28.21, 0, 1, true, 0, 0, 1, -3.151);
      person(-11.55, 28.21, 0, 1, true, 0, 0, 3, -3.151);
    }
  }
  // Each transverse route has a single walking direction. No opposing traffic in the same lane.
  const rowWidth = (z) =>
    z < 0 ? 18.94 : z < 21.4 ? 14.23 : z > 112 ? 32.42 : z > 37 && z < 43 ? 102.5 : 92.69;
  for (let row = 0; row < crossingRows.length; row++) {
    const z = crossingRows[row],
      w = rowWidth(z),
      dir = row % 2 ? -1 : 1;
    const speed = row === 11 ? 2.47 : rand(population.walking.crossMin, population.walking.crossMax);
    const walkers = row < 5 ? 7 : row < 8 ? 4 : row === 8 ? 8 : row === 11 ? 7 : row === 12 ? 6 : 13;
    for (let j = 0; j < walkers; j++)
      person(
        -w + ((j + rand(0.24, 0.76)) * 2 * w) / walkers,
        z,
        2,
        dir,
        false,
        0,
        speed,
        row === 11
          ? 4
          : row === 10 || row === 9
            ? [10, 5, 6, 3, 0][j % 5]
            : row === 8 || row === 12
              ? [3, 6, 5][j % 3]
              : j % 4 === 3
                ? 5
                : 0,
      );
  }
  // Individually timed stair walkers on separate tracks, included in the count slider.
  for (let side of sides) for (let lane of [-1, 1]) person(side, lane, 3, side, false, 0, rand(0.83, 1.04));
  // Shuffle close friends as pairs and distribute the walkers throughout the slider.
  let groups = [];
  for (let i = 0; i < roster.length; ) {
    let pair = roster[i][2] === 0;
    groups.push({ order: rand(), members: roster.slice(i, i + (pair ? 2 : 1)) });
    i += pair ? 2 : 1;
  }
  // Begin with two people heading for the brick landing. They meet via the same distance test as everyone else.
  const approach = groups
    .filter((g) => g.members[0][2] === 1 && g.members[0][0] === -3)
    .sort((a, b) => abs(a.members[0][1] + 9.52) - abs(b.members[0][1] + 9.52))[0];
  const across = groups.find((g) => g.members[0][2] === 2 && g.members[0][1] === -12.76);
  approach.order = -2;
  across.order = -1;
  let stairOrder = 0;
  for (const group of groups)
    if (group.members[0][2] === 3) group.order = [0.048, 0.482, 0.074, 0.46][stairOrder++];
  // Keep both disc players and their prop together when the crowd changes.
  for (const g of groups) {
    const [x, z, route, , , , , act] = g.members[0];
    if (!route && x === 27.58 && z > 17) g.order = 0.012;
    if (act === 7) g.order = 0.026;
    if (!route && x === 27.58 && z < 17) g.order = 0.073;
    if (act === 9) g.order = 0.158 + 0.042 * Math.sign(x);
    if (act === 4 && g.members[0][0] > -45 && x < 45) g.order *= 0.41;
  }

  const delta = -9.52 - approach.members[0][1];
  for (const g of groups) {
    const a = g.members[0];
    if (a[2] === 1 && a[0] < 0) {
      a[1] = north + ((a[1] - north + delta + track) % track);
      if (a[0] !== -3 && a[1] > -5.9 && a[1] < 3.5) a[1] = 3.75 + rand(0.1, 0.54);
    }
  }
  groups.sort((a, b) => a.order - b.order);
  for (let group of groups)
    for (let args of group.members) {
      stitch(...args);
      cuts.push(state.idx / 11);
    }
  const crowd = mesh();
  Object.assign(state, { north, track, crossingRows, smoothRange, laneX, rowWidth, crowd });
}
