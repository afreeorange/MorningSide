import { campusSettings } from '../config/campus.ts';
import { population } from '../config/people.ts';
export function setupClock(state) {
  const PI = Math.PI,
    T = PI * 2,
    { cos, sin, sqrt, abs, max, min } = Math,
    clamp = (x, a, b) => max(a, min(b, x));
  // Campus date and time follow New York on each visit. Other prefs persist.
  let seed = campusSettings.seed,
    season = 0,
    headcount = population.defaultCount,
    minutes = 0;
  let live = true,
    lastCampusMinute = -1,
    liveDay = null;
  const nyTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  function campusTime(stamp) {
    const p = {};
    for (const { type, value } of nyTime.formatToParts(stamp))
      if (type !== 'literal') p[type] = Number(value);
    // Meteorological seasons begin on March 1, June 1, September 1 and December 1.
    return {
      year: p.year,
      month: p.month,
      day: p.day,
      season: (Math.floor(p.month / 3) + 3) % 4,
      minutes: (p.hour % 24) * 60 + p.minute,
    };
  }
  try {
    const saved = JSON.parse(localStorage.getItem('lowsteps.felt.v1'));
    if (saved && Number.isInteger(saved.count)) headcount = Math.max(0, Math.min(200, saved.count));
  } catch {}
  Object.assign(state, { PI, T, cos, sin, sqrt, abs, max, min, clamp, campusTime });
  Object.defineProperties(state, {
    seed: {
      get: () => seed,
      set: (value) => {
        seed = value;
      },
    },
    season: {
      get: () => season,
      set: (value) => {
        season = value;
      },
    },
    headcount: {
      get: () => headcount,
      set: (value) => {
        headcount = value;
      },
    },
    minutes: {
      get: () => minutes,
      set: (value) => {
        minutes = value;
      },
    },
    live: {
      get: () => live,
      set: (value) => {
        live = value;
      },
    },
    lastCampusMinute: {
      get: () => lastCampusMinute,
      set: (value) => {
        lastCampusMinute = value;
      },
    },
    liveDay: {
      get: () => liveDay,
      set: (value) => {
        liveDay = value;
      },
    },
  });
}
