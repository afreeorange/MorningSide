import GUI from 'lil-gui';
import type { start } from '../app.js';
import { population } from '../config/people.ts';
import { lightingOptions } from '../config/lighting.ts';
import { cameraOptions } from '../config/cameras.ts';
import { rendering } from '../config/rendering.ts';

type App = NonNullable<ReturnType<typeof start>>;

// Runtime controls only. Geometry, wardrobe, and tree settings require rebuilding the mesh.
export function attachPanel({ state, controls, capacity }: App) {
  const panel = new GUI({ title: 'Campus studio', width: 270 });
  const talk = population.talking;
  const invalidate = () => {
    state.dirty = true;
    state.refresh = true;
  };
  panel.onChange(invalidate);
  const crowd = {
    get count() {
      return state.headcount;
    },
    set count(value: number) {
      controls.settings(state.season, value);
    },
  };
  panel.add(crowd, 'count', 0, capacity, 1).name('People').listen();
  panel.add(cameraOptions, 'drift', 0, 2, 0.01).name('Camera drift');
  panel.add(lightingOptions, 'lampIntensity', 0, 2, 0.01).name('Window glow');
  panel.add(rendering, 'fps', 10, 60, 1).name('Frame limit');
  const folder = panel.addFolder('Conversations');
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
    if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey && !(e.target instanceof HTMLInputElement))
      panel.show(panel._hidden);
  });
}
