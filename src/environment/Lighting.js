import { seasons } from '../config/seasons.ts';
import { lightingOptions } from '../config/lighting.ts';
export function setupLighting(state) {
  const { unit, cross, up, mul, dot, campusTime, T, cos, sin, PI, clamp, min, gl, uniformWeather, draw } =
    state;
  function matrix(eye, f, w, h, ortho = false) {
    let right = unit(cross(f, up)),
      u = unit(cross(right, f)),
      a = mul(right, 1 / w),
      b = mul(u, 1 / h),
      c = mul(f, ortho ? 1 / 178 : 1.000801),
      d = ortho ? [0, 0, 0] : f;
    return [
      a[0],
      b[0],
      c[0],
      d[0],
      a[1],
      b[1],
      c[1],
      d[1],
      a[2],
      b[2],
      c[2],
      d[2],
      -dot(a, eye),
      -dot(b, eye),
      -dot(c, eye) - (ortho ? 0 : 0.32016),
      ortho ? 1 : -dot(d, eye),
    ];
  }
  let sun,
    lightVP,
    dusk = 0,
    night = 0,
    lamplight = 0,
    quiet = 0,
    refresh = true;
  // Representative light for manually selected seasons outside the current season.
  const daylight = seasons.map((s) => [s.rise, s.set]);
  // Approximate sunrise and sunset at Morningside Heights, computed entirely offline.
  // The local offset at 17:00 UTC applies to both sun events even on a DST change.
  function campusDaylight({ year, month, day }) {
    const date = Date.UTC(year, month - 1, day),
      noonUTC = 17 * 60;
    const offset = campusTime(date + noonUTC * 60000).minutes - noonUTC;
    const start = Date.UTC(year, 0, 1);
    const g = (T * (date - start)) / (Date.UTC(year + 1, 0, 1) - start);
    const eq =
      229.18 *
      (0.000075 + 0.001868 * cos(g) - 0.032077 * sin(g) - 0.014615 * cos(2 * g) - 0.040849 * sin(2 * g));
    const dec =
      0.006918 -
      0.399912 * cos(g) +
      0.070257 * sin(g) -
      0.006758 * cos(2 * g) +
      0.000907 * sin(2 * g) -
      0.002697 * cos(3 * g) +
      0.00148 * sin(3 * g);
    const rad = PI / 180,
      lat = 40.808 * rad;
    const halfDay =
      (4 * Math.acos(clamp((cos(90.833 * rad) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec)), -1, 1))) / rad;
    const noon = 720 + 4 * 73.962 - eq + offset;
    return [Math.round(noon - halfDay), Math.round(noon + halfDay)];
  }
  function sunTimes() {
    const d = state.calendarDate,
      key = d.year * 10000 + d.month * 100 + d.day;
    if (!state.liveDay || state.liveDay.date !== key)
      state.liveDay = { date: key, season: d.season, sun: campusDaylight(d) };
    return state.liveDay.sun;
  }
  function lighting() {
    const [rise, set] = sunTimes(),
      edge = min(state.minutes - rise, set - state.minutes);
    const smooth = (a, b, x) => {
      const u = clamp((x - a) / (b - a), 0, 1);
      return u * u * (3 - 2 * u);
    };
    dusk = 1 - smooth(0, lightingOptions.duskMinutes, edge);
    night = 1 - smooth(-lightingOptions.nightAfterSunset, 7, edge);
    lamplight = clamp(
      lightingOptions.lampIntensity *
        (1 - smooth(-lightingOptions.lampsFullAfterSunset, lightingOptions.lampsBeginBeforeSunset, edge)),
      0,
      1,
    );
    quiet =
      smooth(1300, 1440, state.minutes) * (state.minutes >= 720 ? 1 : 0) +
      (1 - smooth(290, rise, state.minutes));
    const phase = PI * clamp((state.minutes - rise) / (set - rise), 0, 1);
    const fade = smooth(-90, -10, edge);
    sun = unit([
      cos(phase) * fade - 0.59 * (1 - fade),
      0.219 + sin(phase) * seasons[state.season].sunHeight + 0.65 * (1 - fade),
      0.43 + 0.39 * sin(phase) + 0.11 * (1 - fade),
    ]);
  }
  function shadows(buf, t, objs) {
    gl.bindFramebuffer(36160, buf.fb);
    gl.viewport(0, 0, buf.size, buf.size);
    gl.clear(256);
    gl.useProgram(state.depth);
    uniformWeather(state.depth);
    gl.uniform1i(state.loc(state.depth, 'season'), state.season);
    gl.uniform1f(state.loc(state.depth, 'time'), t);
    gl.uniformMatrix4fv(state.loc(state.depth, 'vp'), false, lightVP);
    objs.forEach(draw);
  }
  Object.assign(state, { matrix, campusDaylight, sunTimes, lighting, shadows });
  Object.defineProperties(state, {
    sun: {
      get: () => sun,
      set: (value) => {
        sun = value;
      },
    },
    lightVP: {
      get: () => lightVP,
      set: (value) => {
        lightVP = value;
      },
    },
    dusk: {
      get: () => dusk,
      set: (value) => {
        dusk = value;
      },
    },
    night: {
      get: () => night,
      set: (value) => {
        night = value;
      },
    },
    lamplight: {
      get: () => lamplight,
      set: (value) => {
        lamplight = value;
      },
    },
    quiet: {
      get: () => quiet,
      set: (value) => {
        quiet = value;
      },
    },
    refresh: {
      get: () => refresh,
      set: (value) => {
        refresh = value;
      },
    },
  });
}
