import GUI from 'lil-gui';
import type { start } from '../app.js';
import { population } from '../config/people.ts';
import { lightingOptions } from '../config/lighting.ts';
import { cameraOptions } from '../config/cameras.ts';
import { miniature, rendering } from '../config/rendering.ts';

type App = NonNullable<ReturnType<typeof start>>;

// Runtime controls only. Geometry, wardrobe, and tree settings require rebuilding the mesh.
export function attachPanel(state: App) {
  const panel = new GUI({ title: 'Campus studio', width: 270 });
  panel.close();
  const root = panel.domElement;
  root.style.top = 'var(--top)';
  root.style.right = 'var(--right)';
  root.style.maxWidth = 'calc(100vw - var(--left) - var(--right))';
  root.style.maxHeight = 'calc(100dvh - var(--top) - var(--bottom))';
  root.style.borderRadius = '8px';
  root.style.overflow = 'hidden';
  root.style.boxShadow = '0 3px 16px #07132255';
  root.style.setProperty('--title-background-color', '#132333');
  root.style.setProperty('--number-color', '#98dbcb');
  root.style.setProperty('--title-height', '32px');
  panel.$title.setAttribute('title', 'Toggle Campus studio (H)');
  const talk = population.talking;
  const invalidate = () => {
    state.dirty = true;
    state.refresh = true;
  };
  panel.onChange(({ object }) => {
    // Changing a finish needs a redraw, but no new static shadow map.
    if (object === miniature) {
      state.dirty = true;
      state.reflectAt = -100;
    } else if (object !== rendering) invalidate();
  });
  const look = panel.addFolder('Miniature finish');
  look.add(miniature, 'enabled').name('Use miniature look');
  look.add(miniature, 'softness', 0, 1, 0.01).name('Surface softness');
  look.add(miniature, 'grain', 0, 1, 0.01).name('Film grain');
  look.add(miniature, 'joints', 0, 1.5, 0.01).name('Mortar contrast');
  look.add(miniature, 'foliage', 0, 1, 0.01).name('Leaf texture');
  look.add(miniature, 'shadowRadius', 0.5, 1.6, 0.01).name('Shadow radius');
  look.add(miniature, 'fill', 0, 1, 0.01).name('Sky fill');
  look.add(miniature, 'warmth', 0, 1, 0.01).name('Warmth');
  look.add(miniature, 'haze', 0, 2, 0.01).name('Distance haze');
  look.add({ reset: () => look.reset() }, 'reset').name('Reset finish');
  const crowd = {
    get count() {
      return state.dayState.current;
    },
    set count(value: number) {
      state.setCrowd(value);
    },
  };
  panel.add(crowd, 'count', 0, 200, 1).name('People').listen();
  panel.add(cameraOptions, 'drift', 0, 2, 0.01).name('Camera drift');
  panel.add(lightingOptions, 'lampIntensity', 0, 2, 0.01).name('Window glow');
  const quality = panel.addFolder('Rendering').close();
  const status = document.createElement('div');
  status.style.cssText = 'padding:8px; color:var(--number-color); text-align:center';
  quality.$children.append(status);
  function showResolution() {
    const aa = state.samples > 1 ? state.samples + '× MSAA' : 'MSAA off';
    status.textContent = aa + ' · ' + state.canvas.width + ' × ' + state.canvas.height;
  }
  showResolution();
  new MutationObserver(showResolution).observe(state.canvas, {
    attributes: true,
    attributeFilter: ['width', 'height'],
  });
  quality.add(rendering, 'renderScale', 0.5, 2, 0.05).name('Render scale').onChange(state.resize);
  quality.add(rendering, 'fps', 10, 60, 1).name('Frame limit');
  const twilight = panel.addFolder('Twilight').close();
  twilight.add(lightingOptions, 'duskMinutes', 15, 240, 1).name('Dusk minutes');
  twilight.add(lightingOptions, 'nightAfterSunset', 10, 150, 1).name('Minutes to night');
  twilight.add(lightingOptions, 'lampsBeginBeforeSunset', 5, 150, 1).name('Lamps before dusk');
  twilight.add(lightingOptions, 'lampsFullAfterSunset', 0, 60, 1).name('Full after sunset');
  const folder = panel.addFolder('Conversations').close();
  folder.add(talk, 'enabled');
  folder.add(talk, 'probability', 0, 1, 0.01);
  folder.add(talk, 'minSeconds', 1, 6, 0.05);
  folder.add(talk, 'maxSeconds', 1, 8, 0.05);
  folder.add(talk, 'cooldownSeconds', 0, 60, 0.5);
  folder.add(talk, 'gesture', 0, 1.4, 0.01);
  folder.add(talk, 'nod', 0, 1.4, 0.01);
  const actions = {
    exportPreset() {
      const blob = new Blob([JSON.stringify(panel.save(), null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.download = 'columbia-preset.json';
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    },
    importPreset() {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = async () => {
        if (!input.files?.length) return;
        const before = panel.save();
        try {
          const preset = JSON.parse(await input.files[0].text());
          if (!preset.controllers || !preset.folders?.Conversations) throw Error();
          panel.load(preset);
          for (const item of panel.controllersRecursive()) {
            const value = item.getValue();
            if (
              typeof value !== typeof item.initialValue ||
              (typeof value === 'number' && !Number.isFinite(value))
            )
              throw Error();
          }
          invalidate();
        } catch {
          panel.load(before);
          alert('Choose a JSON preset exported from Campus studio.');
        }
      };
      input.click();
    },
  };
  panel.add(actions, 'exportPreset').name('Export settings');
  panel.add(actions, 'importPreset').name('Import settings');
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.key.toLowerCase() !== 'h') return;
    if (e.target instanceof Element && e.target.closest('input, select, textarea, [contenteditable]')) return;
    panel.open(panel._closed);
  });
}
