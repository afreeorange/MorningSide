import { clamp } from '../engine/math.js';
import { population } from '../config/people.ts';
import { lightingOptions } from '../config/lighting.ts';
import { initialSeason } from '../config/seasons.ts';
export function createState() {
  let season = initialSeason,
    headcount = population.defaultCount,
    minutes = lightingOptions.initialMinutes;
  // The development server starts from config on each reload for quick experiments.
  if (!import.meta.env.DEV)
    try {
      const saved = JSON.parse(localStorage.getItem('lowsteps.felt.v1'));
      if (saved && Number.isInteger(saved.season)) season = Math.max(0, Math.min(3, saved.season));
      if (saved && Number.isInteger(saved.minutes))
        minutes = clamp(5 * Math.round(saved.minutes / 5), 0, 1435);
      if (saved && Number.isInteger(saved.count)) headcount = Math.max(0, Math.min(200, saved.count));
    } catch {}
  return {
    season,
    minutes,
    headcount,
    dirty: true,
    refresh: true,
    camera: 0,
    yaw: 0,
    tilt: 0,
    zoom: 1,
    playing: true,
    last: 0,
    elapsed: 0,
  };
}
export function remember({ season, minutes, headcount }) {
  if (import.meta.env.DEV) return;
  try {
    localStorage.setItem('lowsteps.felt.v1', JSON.stringify({ season, count: headcount, minutes }));
  } catch {}
}
