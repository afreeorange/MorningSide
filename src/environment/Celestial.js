// Low-precision apparent sky for Morningside Heights. Angles below are in degrees.
// Sidereal rotation: https://aa.usno.navy.mil/faq/GAST
// Truncated solar and lunar series from Meeus, Astronomical Algorithms, ch. 25 and 47.
const rad = Math.PI / 180;
const sin = (a) => Math.sin(a * rad);
const cos = (a) => Math.cos(a * rad);
const latitude = 40.8075,
  longitude = -73.9626;
const bearing = 29; // Estimated clockwise bearing of campus -Z (toward Low) from true north.

export function skyTime(state) {
  if (state.live && state.lastCampusMinute >= 0) return state.lastCampusMinute * 60000;
  const { year, month, day } = state.calendarDate;
  const wall = Date.UTC(year, month - 1, day, 0, state.minutes);
  // Prefer the first occurrence in November and roll skipped March minutes forward.
  const early = wall + 4 * 3600000;
  return state.campusTime(early).minutes === state.minutes ? early : early + 3600000;
}

export function celestialFrame(stamp) {
  const days = stamp / 86400000 - 10957.5; // J2000.0
  const t = days / 36525;
  const sidereal = 280.46061837 + 360.98564736629 * days + longitude;
  const tilt = 23.43929 - 0.013004 * t;
  function local(x, y, z) {
    const meridian = x * cos(sidereal) + y * sin(sidereal);
    const east = y * cos(sidereal) - x * sin(sidereal);
    const north = z * cos(latitude) - meridian * sin(latitude);
    const up = z * sin(latitude) + meridian * cos(latitude);
    return [east * cos(bearing) - north * sin(bearing), up, -east * sin(bearing) - north * cos(bearing)];
  }

  // Precess the catalog axes from J2000 to the observing date.
  function axis(x, y, z) {
    const a = 0.640616 * t,
      b = 0.556753 * t;
    const u = x * cos(a) - y * sin(a),
      v = x * sin(a) + y * cos(a);
    const w = u * cos(b) - z * sin(b);
    return local(w * cos(a) - v * sin(a), w * sin(a) + v * cos(a), u * sin(b) + z * cos(b));
  }
  const axes = [...axis(1, 0, 0), ...axis(0, 1, 0), ...axis(0, 0, 1)];
  function ecliptic(lon, lat) {
    const y = sin(lon) * cos(lat),
      z = sin(lat);
    return local(cos(lon) * cos(lat), y * cos(tilt) - z * sin(tilt), y * sin(tilt) + z * cos(tilt));
  }

  const m = 357.5291 + 35999.0503 * t;
  const sunlight = ecliptic(280.46646 + 36000.76983 * t + 1.9146 * sin(m) + 0.02 * sin(2 * m), 0);
  const l = 218.31645 + 481267.88123 * t;
  const d = 297.85019 + 445267.1114 * t;
  const p = 134.9634 + 477198.8675 * t;
  const f = 93.2721 + 483202.01752 * t;
  const lon =
    l +
    6.289 * sin(p) +
    1.274 * sin(2 * d - p) +
    0.658 * sin(2 * d) +
    0.214 * sin(2 * p) -
    0.186 * sin(m) -
    0.114 * sin(2 * f) +
    0.059 * sin(2 * d - 2 * p) +
    0.057 * sin(2 * d - m - p) +
    0.053 * sin(2 * d + p) +
    0.046 * sin(2 * d - m) +
    0.041 * sin(p - m) -
    0.035 * sin(d) -
    0.031 * sin(m + p);
  const lat =
    5.128 * sin(f) +
    0.281 * sin(p + f) +
    0.278 * sin(p - f) +
    0.173 * sin(2 * d - f) +
    0.055 * sin(2 * d - p + f) +
    0.046 * sin(2 * d - p - f) +
    0.033 * sin(2 * d + f) +
    0.017 * sin(2 * p + f);
  const distance = 385001 - 20905 * cos(p) - 3699 * cos(2 * d - p) - 2956 * cos(2 * d) - 570 * cos(2 * p);
  const direction = ecliptic(lon, lat);
  direction[1] -= 6371 / distance; // Parallax from the observer's position on Earth.
  const length = Math.hypot(...direction);
  const moon = direction.map((v) => v / length);
  return { axes, sunlight, moon, radius: 1737.4 / (distance * length) };
}
