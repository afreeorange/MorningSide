import { expect, it } from 'vitest';
import { wrap, laneX, walkingTime } from '../src/people/Navigation.js';
import { ground } from '../src/campus/grounds/elevation.js';
it('wraps either direction at path ends', () => {
  expect(wrap(-2, 10)).toBe(8);
  expect(wrap(21, 10)).toBe(1);
});
it('keeps the centerline clear and follows the terraced steps', () => {
  for (const z of [-27, -15, 0, 29, 65, 98])
    for (let lane = 1; lane <= 3; lane++) {
      expect(laneX(lane, z)).toBeGreaterThan(0);
      expect(laneX(-lane, z)).toBe(-laneX(lane, z));
    }
  expect(ground(-28)).toBeCloseTo(5.76);
  expect(ground(0)).toBe(0);
  expect(ground(40)).toBeCloseTo(-3.78);
});
it('subtracts exactly the time spent talking from a walker’s clock', () => {
  const person = { lost: 4, release: 12 };
  expect(walkingTime(person, 9)).toBe(8);
  expect(walkingTime(person, 12)).toBe(8);
  expect(walkingTime(person, 13)).toBe(9);
});
