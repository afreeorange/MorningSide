import { afterEach, expect, it, vi } from 'vitest';
import { setupAnimation } from '../src/engine/Animation.js';

afterEach(() => vi.unstubAllGlobals());

function scene() {
  vi.stubGlobal('document', { hidden: false });
  vi.stubGlobal('devicePixelRatio', 2);
  const schedule = vi.fn();
  vi.stubGlobal('requestAnimationFrame', schedule);
  const state = {
    min: Math.min,
    max: Math.max,
    sqrt: Math.sqrt,
    canvas: { clientWidth: 1280, clientHeight: 720, width: 0, height: 0 },
    playing: true,
    live: true,
    last: 0,
    elapsed: 0,
    render: vi.fn(),
    note: { hidden: false },
    pollWeather: vi.fn(),
    syncCampusClock: vi.fn(),
    updateAudioState: vi.fn(),
  };
  setupAnimation(state);
  return Object.assign(state, { schedule }) as typeof state & {
    schedule: typeof schedule;
    frame: (now: number) => void;
    resize: () => void;
    setWallpaperPower: (visible: boolean, saving: boolean) => void;
  };
}

it('reduces the backing resolution and frame rate and restores both', () => {
  const s = scene();
  s.resize();
  expect(s.canvas).toMatchObject({ width: 2560, height: 1440 });
  s.setWallpaperPower(true, true);
  expect(s.canvas).toMatchObject({ width: 1920, height: 1080 });
  s.frame(100);
  s.frame(150);
  expect(s.render).toHaveBeenCalledTimes(1);
  s.frame(167);
  expect(s.render).toHaveBeenCalledTimes(2);
  s.setWallpaperPower(true, false);
  expect(s.canvas).toMatchObject({ width: 2560, height: 1440 });
  s.frame(200);
  s.frame(234);
  expect(s.render).toHaveBeenCalledTimes(4);
});

it('stops hidden work, resumes once and preserves manual pause and time', () => {
  const s = scene();
  s.playing = s.live = false;
  s.setWallpaperPower(false, false);
  s.frame(100);
  s.setWallpaperPower(false, true);
  expect(s.render).not.toHaveBeenCalled();
  expect(s.schedule).not.toHaveBeenCalled();
  expect(s.pollWeather).not.toHaveBeenCalled();
  s.setWallpaperPower(true, true);
  s.setWallpaperPower(true, true);
  expect(s.schedule).toHaveBeenCalledTimes(1);
  s.frame(5000);
  s.frame(5100);
  expect(s.render).toHaveBeenCalledTimes(1);
  expect(s.syncCampusClock).not.toHaveBeenCalled();
  expect(s.playing).toBe(false);
  expect(s.canvas.width).toBe(1920);
});

it('keeps a pending frame on a quick Space switch and refreshes New York time', () => {
  const s = scene();
  s.frame(100);
  s.setWallpaperPower(false, false);
  s.setWallpaperPower(true, false);
  expect(s.schedule).toHaveBeenCalledTimes(1);
  expect(s.syncCampusClock).toHaveBeenCalledWith(true);
  s.frame(5000);
  expect(s.elapsed).toBe(0);
});
