import { expect, it } from 'vitest';
import { celestialFrame, skyTime } from '../src/environment/Celestial.js';

it('places the Moon close to the Sun over campus during the April 2024 eclipse', () => {
  const { moon, sunlight } = celestialFrame(Date.UTC(2024, 3, 8, 19, 25));
  expect(moon[1]).toBeGreaterThan(0.6);
  expect(Math.hypot(...moon.map((v, i) => v - sunlight[i]))).toBeLessThan(0.01);
});

it('keeps the north celestial pole at the campus latitude while stars rotate', () => {
  const noon = Date.UTC(2000, 0, 1, 12);
  const first = celestialFrame(noon).axes;
  const second = celestialFrame(noon + 12 * 3600000).axes;
  expect(first[7]).toBeCloseTo(Math.sin((40.8075 * Math.PI) / 180), 5);
  expect(second[7]).toBeCloseTo(first[7], 5);
  expect(Math.abs(first[1] + second[1])).toBeLessThan(0.01);
});

it('distinguishes the repeated New York hour in live mode', () => {
  const second = Date.UTC(2026, 10, 1, 6, 30);
  const state = {
    live: true,
    lastCampusMinute: second / 60000,
    minutes: 90,
    calendarDate: { year: 2026, month: 11, day: 1 },
    campusTime: () => ({ minutes: 90 }),
  };
  expect(skyTime(state)).toBe(second);
  expect(skyTime({ ...state, live: false })).toBe(second - 3600000);
});
