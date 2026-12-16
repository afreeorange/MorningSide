import { abs, rand, sides } from '../engine/math.js';
import { north, track, crossingRows, rowWidth } from '../people/Navigation.js';
import { population } from '../config/people.ts';
export function rosterGroups() {
  const roster = [];
  function person(...args) {
    roster.push(args);
  }
  for (let side of sides) {
    const start = rand(0, track / 11);
    for (let j = 0; j < 11; j++) {
      for (let lane = 0; lane < 3; lane++) {
        const z = north + ((start + (j * track) / 11 + rand(-1.18, 1.18) + track) % track);
        person(side * (lane + 1), z, 1, side, false, 0, population.walking.throughSpeed + 0.046 * side);
      }
    }
    // Paired seats leave the through lanes clear.
    for (let [x, z] of [
      [7.84, 5.12],
      [10.4, 5.6],
      [12, 3.8],
      [7.29, -4.25],
      [10.85, -6.05],
      [15, -3.35],
      [7.52, -21.25],
      [10.06, -24.4],
    ]) {
      for (let j = 0; j < 2; j++) person(side * (x + 0.966 * j), z, 0, 1, true, rand(-0.16, 0.16), 0);
    }
  }
  // Each transverse route has a single walking direction. No opposing traffic in the same lane.
  for (let row = 0; row < crossingRows.length; row++) {
    const z = crossingRows[row],
      w = rowWidth(z),
      dir = row % 2 ? -1 : 1;
    const speed = rand(population.walking.crossMin, population.walking.crossMax);
    const walkers = row < 5 ? 7 : row < 8 ? 6 : row === 8 ? 10 : row === 11 ? 9 : 10;
    for (let j = 0; j < walkers; j++)
      person(-w + ((j + rand(0.24, 0.76)) * 2 * w) / walkers, z, 2, dir, false, 0, speed);
  }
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
  const delta = -9.52 - approach.members[0][1];
  for (const g of groups) {
    const a = g.members[0];
    if (a[2] === 1 && a[0] < 0) {
      a[1] = north + ((a[1] - north + delta + track) % track);
      if (a[0] !== -3 && a[1] > -5.9 && a[1] < 3.5) a[1] = 3.75 + rand(0.1, 0.54);
    }
  }
  groups.sort((a, b) => a.order - b.order);
  return groups;
}
