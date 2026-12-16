import { expect, it } from 'vitest';
import { lighting } from '../src/environment/Lighting.js';
import { daylight } from '../src/config/seasons.ts';
it('turns windows on gradually at the sunset of each season', () => {
  for (const [season, [, sunset]] of daylight.entries()) {
    expect(lighting(season, 720).lamplight).toBe(0);
    expect(lighting(season, sunset).lamplight).toBeGreaterThan(0);
    expect(lighting(season, sunset).lamplight).toBeLessThan(1);
    expect(lighting(season, 1410).lamplight).toBe(1);
  }
});
