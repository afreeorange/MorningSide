import { seasons } from '../config/seasons.ts';
import { weather } from '../config/weather.ts';
import { population } from '../config/people.ts';
export function setupWeather(state) {
  const { sin, cos, PI, $, clamp, abs, max, academic, iso, min } = state;
  let dayState = {},
    conditions = null,
    wxRequested = 0,
    reading = null,
    failed = false,
    inFlight = false,
    snow = 0,
    wet = 0,
    lastWeatherTime = -1;
  function typical(d, h) {
    const key = d.year * 400 + d.month * 32 + d.day,
      phase = sin(key * 43.27 + Math.floor(h / 6) * 0.49);
    const temp = seasons[state.season].tempC + 4.4 * cos(((h - 15) * PI) / 12) + 2.3 * sin(key);
    const kind = phase > 0.79 ? (temp < 2 ? 'snow' : 'rain') : phase > 0.16 ? 'cloudy' : 'clear';
    return {
      kind,
      temp,
      cloud: kind === 'clear' ? 0.32 : kind === 'cloudy' ? 0.77 : 0.95,
      wind: 0.42 + 0.21 * phase,
    };
  }
  function pollWeather() {
    if (
      !state.initialized ||
      $('#weather').value !== 'live' ||
      inFlight ||
      !state.live ||
      Date.now() < wxRequested
    )
      return;
    if (!window.fetch || !window.AbortController) {
      failed = true;
      wxRequested = Date.now() + weather.retryMs;
      synchronize();
      return;
    }
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), weather.timeoutMs);
    inFlight = true;
    wxRequested = Date.now() + weather.refreshMs;
    // Fixed Morningside Heights coordinates. No device location, account or key.
    Promise.resolve()
      .then(() =>
        fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=40.8075&longitude=-73.9626&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation,snowfall&timezone=America%2FNew_York',
          {
            signal: controller.signal,
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            cache: 'no-store',
          },
        ),
      )
      .then((response) => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then(({ current: c }) => {
        if (
          !c ||
          ![
            c.weather_code,
            c.temperature_2m,
            c.cloud_cover,
            c.wind_speed_10m,
            c.precipitation,
            c.snowfall,
          ].every(Number.isFinite)
        )
          throw Error();
        const code = c.weather_code,
          kind =
            c.snowfall > 0 || [71, 73, 75, 77, 85, 86].includes(code)
              ? 'snow'
              : code >= 51 || c.precipitation > 0
                ? 'rain'
                : code >= 3 || c.cloud_cover > 62
                  ? 'cloudy'
                  : 'clear';
        reading = {
          kind,
          temp: c.temperature_2m,
          wind: clamp(c.wind_speed_10m / 25, 0.11, 1.6),
          cloud: c.cloud_cover / 100,
          at: Date.now(),
        };
        failed = false;
      })
      .catch(() => {
        reading = null;
        failed = true;
        wxRequested = Date.now() + weather.retryMs;
      })
      .finally(() => {
        clearTimeout(timeout);
        inFlight = false;
        synchronize();
      });
  }
  function synchronize() {
    const d = state.calendarDate,
      h = state.minutes / 60,
      mode = $('#weather').value;
    const automatic = mode === 'live' || mode === 'typical';
    const real = state.live && mode === 'live' && reading && abs(Date.now() - reading.at) < 1800000;
    let wx = real ? { ...reading } : typical(d, h);
    if (!automatic) {
      wx.kind = mode;
      wx.cloud = { clear: 0.16, cloudy: 0.87, rain: 0.997, snow: 0.89 }[mode];
      if (mode === 'snow') wx.temp = -2;
      if (mode === 'rain') wx.temp = max(5, wx.temp);
    }
    wx.rain = wx.kind === 'rain';
    wx.snow = wx.kind === 'snow';
    if (!conditions || wx.kind !== conditions.kind) {
      snow = wx.snow ? 0.14 : 0;
      wet = wx.rain ? 0.74 : 0;
      state.prints.length = 0;
      lastWeatherTime = -1;
    }
    conditions = wx;
    dayState = academic(d);
    const a = dayState,
      late = h >= 21 || h < 6;
    const rush = !a.weekend && !a.off && !a.study && h >= 8 && h < 18 && (state.minutes - 480) % 75 < 12;
    const curve = population.hourly;
    let i = 1;
    while (h > curve[i][0]) i++;
    const [x, p] = curve[i - 1],
      [X, P] = curve[i];
    let count = (p + ((P - p) * (h - x)) / (X - x)) * a.factor * (rush ? 1.2 : 1);
    if (a.study && late) count += 16;
    if (wx.rain || wx.snow) count *= wx.rain ? 0.69 : 0.82;
    state.seasonalCrowd = clamp(Math.round(count), 2, 200);
    const activity = late
      ? a.study
        ? 'Late study at Butler'
        : 'Quiet hours'
      : h < 8
        ? 'Morning walks'
        : a.study
          ? 'Study sessions'
          : rush
            ? 'Class change'
            : h < 11
              ? 'Morning coffee'
              : h < 14
                ? 'Lunch on campus'
                : h < 17
                  ? wx.rain || wx.snow || state.season === 3
                    ? 'Afternoon on campus'
                    : 'Afternoon on the lawns'
                  : h < 19
                    ? 'Evening walks'
                    : 'Library hours';
    const current = state.pref.auto
      ? max(state.seasonalCrowd, { 17: 4, 18: 3, 19: 1, 20: 5 }[state.camera] || 0)
      : state.manualCount;
    Object.assign(a, {
      current,
      late,
      rush,
      h,
      cart: h >= 6.5 && h < 17.5 && !a.off,
      tour: h >= 9.5 && h < 16.5 && !a.off && !wx.snow && !wx.rain,
      picnic: h >= 10.75 && h < 18.7 && state.season !== 3 && !wx.rain && !wx.snow,
    });
    $('#date').value = iso(d);
    $('#people').value = current;
    $('#total').textContent = current;
    $('#term').textContent =
      ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][a.wd] +
      ' · ' +
      a.term +
      (a.known ? '' : ' (estimated)');
    const preview =
      state.camera === 17 && !a.cart
        ? 'Coffee cart preview'
        : state.camera === 20 && !a.tour
          ? 'Campus tour preview'
          : state.camera === 18 && !a.picnic
            ? 'Picnic preview'
            : activity;
    $('#routine').textContent = preview + ' · ' + current + (current === 1 ? ' person' : ' people');
    $('#popHint').textContent = state.pref.auto
      ? 'Move the slider for a fixed crowd.'
      : 'Fixed crowd. Switch routines on for automatic numbers.';
    const status = real
      ? 'Live · NYC'
      : mode === 'live'
        ? state.live
          ? failed
            ? 'Offline · Typical'
            : 'Typical · Connecting…'
          : 'Preview · Typical'
        : automatic
          ? 'Typical'
          : 'Preview';
    $('#report').textContent = status + ' · ' + wx.kind + ' · ' + Math.round(wx.temp * 1.8 + 32) + ' °F';
    state.dirty = state.refresh = true;
    state.reflectAt = -100;
  }
  function advanceWeather(t) {
    const dt = lastWeatherTime < 0 ? 0 : clamp(t - lastWeatherTime, 0, 0.25);
    lastWeatherTime = t;
    if (conditions.snow) {
      const before = snow;
      snow = min(0.99, snow + dt * weather.snowRate);
      if (before <= 0.45 && snow > 0.45) state.refresh = true;
    }
    if (conditions.rain) wet = min(1, wet + dt * weather.rainRate);
  }

  Object.assign(state, { pollWeather, synchronize, advanceWeather });
  Object.defineProperties(state, {
    dayState: {
      get: () => dayState,
      set: (value) => {
        dayState = value;
      },
    },
    conditions: {
      get: () => conditions,
      set: (value) => {
        conditions = value;
      },
    },
    wxRequested: {
      get: () => wxRequested,
      set: (value) => {
        wxRequested = value;
      },
    },
    snow: {
      get: () => snow,
      set: (value) => {
        snow = value;
      },
    },
    wet: {
      get: () => wet,
      set: (value) => {
        wet = value;
      },
    },
  });
}
