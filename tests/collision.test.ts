import { expect, it } from 'vitest';
import { canPass } from '../src/people/Collision.js';
import { laneX } from '../src/people/Navigation.js';
it('keeps a crossing free for an arriving pedestrian and opens it after they pass', () => {
  const gate = { line: laneX(1, 9.02) - 1.36, side: 1 };
  const p = { z: 9.02, speed: 1.36, dir: 1, stops: [{}, gate] };
  const through = [{ x: 1, z: 8.02, dir: 1, speed: 1, id: 0, lost: 0, release: -1 }];
  const ctx = { headcount: 1, through };
  expect(canPass(p, gate, 0, 4, ctx)).toBe(false);
  expect(canPass(p, gate, 4, 4, ctx)).toBe(true);
  expect(canPass(p, gate, 4, 0.9, ctx)).toBe(false);
});
