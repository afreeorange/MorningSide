import { population } from '../config/people.ts';
export function setupCalendar(state) {
  const { campusTime } = state;
  // Clock, academic year and weather are independent of the animation clock.
  // Campus calendar source: https://registrar.columbia.edu/content/academic-calendar
  let calendarDate = campusTime(Date.now()),
    manualCount = state.headcount,
    seasonalCrowd = 0,
    initialized = false;
  const tracks = [
    'Footsteps',
    'Birdsong',
    'Fountains',
    'Wind in the trees',
    'Rain on umbrellas',
    'Manhattan traffic',
    'Chapel bells',
  ];
  let pref = {
    auto: population.automatic,
    details: true,
    fauna: true,
    weather: 'live',
    sound: false,
    level: 42,
    channels: tracks.map((name) => name !== 'Wind in the trees'),
    mixVersion: 2,
    playing: true,
  };
  try {
    const o = JSON.parse(localStorage.getItem('columbia.campus.v2'));
    // Older mixes stored Distant conversations immediately after Footsteps.
    if (Array.isArray(o?.channels) && o.channels.length === 8) o.channels.splice(1, 1);
    if (o && Array.isArray(o.channels) && o.channels.length === tracks.length) {
      // The old toolbar forced every channel on. Keep customized mixes intact.
      if (!o.mixVersion && o.channels.every(Boolean)) delete o.channels;
      Object.assign(pref, o);
    }
  } catch {}
  // Older saved preferences could disable seasonal details.
  pref.details = true;
  function savePrefs() {
    try {
      localStorage.setItem('columbia.campus.v2', JSON.stringify(pref));
    } catch {}
  }
  const iso = (d) => [d.year, String(d.month).padStart(2, '0'), String(d.day).padStart(2, '0')].join('-');
  const weekday = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const monday = (y, m, n) => 1 + ((8 - weekday(y, m, 1)) % 7) + 7 * (n - 1);
  function academic(d) {
    const { year: y, month: m, day } = d,
      wd = weekday(y, m, day),
      md = m * 100 + day,
      weekend = wd === 0 || wd === 6;
    const known = (y === 2026 && md >= 901) || (y === 2027 && md <= 519);
    const labor = monday(y, 9, 1),
      jan = monday(y, 1, 3) + 1;
    const march = y === 2027 ? 15 : monday(y, 3, 3),
      may = y === 2027 ? 3 : monday(y, 5, 1);
    const thank = 22 + ((11 - weekday(y, 11, 22)) % 7);
    const end = y === 2026 ? 14 : monday(y, 12, 2),
      start = 901 + labor;
    let term = md >= 800 ? 'Fall term' : 'Spring term',
      factor = 1,
      study = false,
      off = false;
    if (md > 1200 + end + 9 || md < 100 + jan) {
      term = 'Winter break';
      factor = 0.27;
      off = true;
    } else if (md >= 300 + march - 2 && md <= 300 + march + 6) {
      term = 'Spring recess';
      factor = 0.36;
      off = true;
    } else if (md >= 500 + may + 14 && md <= 500 + may + 16) {
      term = 'Commencement week';
      factor = 1.32;
    } else if (md > 500 + may + 11 && md < start - 1) {
      term = 'Summer session';
      factor = 0.57;
    } else if (md > 1200 + end || (md > 500 + may && md <= 500 + may + 11)) {
      study = true;
      term = (m === 5 ? day <= may + 3 : day <= end + 2) ? 'Study days' : 'Final exams';
      factor = 0.86;
    }
    if ((m === 8 && day >= 27) || (m === 9 && day <= labor)) {
      term = 'Orientation';
      factor = 1.14;
    }
    if (
      (m === 11 && day >= thank - 1 && day <= thank + 2) ||
      md === 704 ||
      md === 901 + labor - 1 ||
      md === 101 ||
      (m === 11 && day >= monday(y, 11, 1) && day <= monday(y, 11, 1) + 1)
    ) {
      term = 'Holiday';
      factor = 0.22;
      off = true;
    }
    if (weekend) factor *= 0.69;
    return { term, factor, study, off, weekend, wd, known };
  }
  Object.assign(state, { tracks, savePrefs, iso, academic });
  Object.defineProperties(state, {
    calendarDate: {
      get: () => calendarDate,
      set: (value) => {
        calendarDate = value;
      },
    },
    manualCount: {
      get: () => manualCount,
      set: (value) => {
        manualCount = value;
      },
    },
    seasonalCrowd: {
      get: () => seasonalCrowd,
      set: (value) => {
        seasonalCrowd = value;
      },
    },
    initialized: {
      get: () => initialized,
      set: (value) => {
        initialized = value;
      },
    },
    pref: {
      get: () => pref,
      set: (value) => {
        pref = value;
      },
    },
  });
}
