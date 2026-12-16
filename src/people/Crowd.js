import { reseed } from '../engine/math.js';
import { rosterGroups } from './Roster.js';
import { createStitcher } from './Person.js';
import { createSimulation } from './Simulation.js';
export function createCrowd(geo) {
  reseed(Math.random() * 4294967296);
  const people = [],
    cuts = [0],
    groups = rosterGroups();
  const stitch = createStitcher(geo, people);
  for (let group of groups)
    for (let args of group.members) {
      stitch(...args);
      cuts.push(geo.idx / 11);
    }
  const crowd = geo.mesh();

  return { people, crowd, cuts, ...createSimulation(people) };
}
