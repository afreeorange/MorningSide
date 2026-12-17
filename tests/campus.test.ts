import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { setupClock } from '../src/engine/Clock.js';
import { setupCalendar } from '../src/environment/Calendar.js';
import { setupViewState } from '../src/engine/ViewState.js';
import { setupCamera } from '../src/engine/Camera.js';
import { setupLowSteps } from '../src/campus/grounds/LowSteps.js';
import { viewNames } from '../src/config/cameras.ts';

function campus() {
  const state: Record<string, any> = {
    canvas: { width: 1440, height: 900 },
    dogX: -11,
    tourX: -20,
    box: () => {},
  };
  setupClock(state);
  setupCalendar(state);
  setupViewState(state);
  setupCamera(state);
  return state;
}
test('New York midnight advances the season and date together', () => {
  const { campusTime } = campus();
  expect(campusTime(Date.parse('2027-03-01T04:59Z'))).toMatchObject({
    day: 28,
    month: 2,
    season: 3,
    minutes: 1439,
  });
  expect(campusTime(Date.parse('2027-03-01T05:00Z'))).toMatchObject({
    day: 1,
    month: 3,
    season: 0,
    minutes: 0,
  });
  expect(campusTime(Date.parse('2027-06-01T04:00Z'))).toMatchObject({ season: 1, minutes: 0 });
  expect(campusTime(Date.parse('2027-09-01T04:00Z'))).toMatchObject({ season: 2, minutes: 0 });
});
test('Scheduled term, winter break and commencement', () => {
  const { academic, tracks } = campus();
  expect(academic({ year: 2026, month: 12, day: 16 }).study).toBe(true);
  expect(academic({ year: 2026, month: 12, day: 29 }).off).toBe(true);
  expect(academic({ year: 2027, month: 5, day: 19 }).term).toBe('Commencement week');
  expect(tracks).toHaveLength(8);
});
test('Pedestrian heights meet the landings', () => {
  const state = campus();
  setupLowSteps(state);
  for (const [z, y] of [
    [-23, 5.76],
    [-7.4, 2.16],
    [0, 0],
    [7.4, -2.16],
    [40, -3.78],
  ])
    expect(state.ground(z)).toBeCloseTo(y);
});
test('View menu matches the camera list by ID', () => {
  const page = readFileSync('src/index.html', 'utf8');
  const menu = page.split('id="chooseView"')[1].split('</select>')[0];
  const options = Array.from(menu.matchAll(/<option value="(\d+)"[^>]*>([^<]+)/g));
  expect(options).toHaveLength(viewNames.length);
  const labels = options.sort((a, b) => Number(a[1]) - Number(b[1])).map((m) => m[2].split(' · ')[0]);
  expect(labels).toEqual(viewNames);
});
test.each(viewNames.map((name, i) => [name, i] as const))(
  '%s has a valid camera on both screen shapes',
  (_, i) => {
    const state = campus();
    state.camera = i;
    state.reverse = i === 1 || i === 3;
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      state.canvas = { width, height };
      const { eye, az, pitch, fov } = state.cameraPose(1.5);
      expect([...eye, az, pitch, fov].every(Number.isFinite)).toBe(true);
      expect(fov).toBeGreaterThan(0);
    }
  },
);
