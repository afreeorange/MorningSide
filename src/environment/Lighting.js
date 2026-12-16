import { PI, cos, sin, min, clamp, unit } from '../engine/math.js';
import { lightingOptions } from '../config/lighting.ts';
import { daylight, seasons } from '../config/seasons.ts';
export function lighting(season, minutes) {
  let sun, dusk, night, lamplight, quiet;
  const [rise, set] = daylight[season],
    edge = min(minutes - rise, set - minutes);
  const smooth = (a, b, x) => {
    const u = clamp((x - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
  };
  dusk = 1 - smooth(0, lightingOptions.duskMinutes, edge);
  night = 1 - smooth(-lightingOptions.nightAfterSunset, 7, edge);
  lamplight =
    (1 - smooth(-lightingOptions.lampsFullAfterSunset, lightingOptions.lampsBeginBeforeSunset, edge)) *
    lightingOptions.lampIntensity;
  quiet = smooth(1300, 1440, minutes) * (minutes >= 720 ? 1 : 0) + (1 - smooth(290, rise, minutes));
  const phase = PI * clamp((minutes - rise) / (set - rise), 0, 1);
  const fade = smooth(-90, -10, edge);
  sun = unit([
    cos(phase) * fade - 0.59 * (1 - fade),
    0.219 + sin(phase) * seasons[season].sunHeight + 0.65 * (1 - fade),
    0.43 + 0.39 * sin(phase) + 0.11 * (1 - fade),
  ]);
  return { sun, dusk, night, lamplight, quiet };
}
