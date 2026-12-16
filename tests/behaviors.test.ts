import { expect, it } from 'vitest';
import { rosterGroups } from '../src/people/Roster.js';
import { createSimulation } from '../src/people/Simulation.js';
import { reseed } from '../src/engine/math.js';
import { population } from '../src/config/people.ts';

function simulate() {
  reseed(3426);
  const people = rosterGroups()
    .flatMap((group) => group.members)
    .map(([x, z, route, dir, sit, heading, speed], i) => ({
      x,
      z,
      route,
      dir,
      sit,
      heading,
      speed,
      s: 1,
      phase: i * 0.123,
    }));
  return { ...createSimulation(people), people };
}
it('stops the gait, exchanges gestures and resumes both paths after a chat', () => {
  const { update, pose, conversations } = simulate();
  let spoke = false,
    chat = false;
  for (let i = 0; i <= 240; i++) {
    update(i / 30, 2);
    if (conversations.length) {
      chat = true;
      expect(pose[14]).toBe(0);
      expect(pose[22]).toBe(0);
      if (pose[257 * 8 + 1] > 0 || pose[258 * 8 + 1] > 0) spoke = true;
    }
  }
  expect(chat).toBe(true);
  expect(spoke).toBe(true);
  expect(conversations).toHaveLength(0);
  expect(pose[14]).toBeGreaterThan(0.9);
  expect(pose[22]).toBeGreaterThan(0.9);
});
it('releases a partner immediately if the slider removes the other person', () => {
  const { update, conversations, pose } = simulate();
  for (let i = 0; i < 90; i++) update(i / 30, 2);
  expect(conversations).toHaveLength(1);
  update(3, 1);
  expect(conversations).toHaveLength(0);
  expect(pose[14]).toBe(1);
  update(3, 0);
  update(3, 200);
  expect(pose.every(Number.isFinite)).toBe(true);
});
it('respects disabled conversations', () => {
  const { update, conversations } = simulate();
  const original = population.talking.enabled;
  try {
    population.talking.enabled = false;
    for (let i = 0; i <= 90; i++) update(i / 30, 2);
    expect(conversations).toHaveLength(0);
  } finally {
    population.talking.enabled = original;
  }
});
