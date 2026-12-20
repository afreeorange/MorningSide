// Installed only in the bundled WebView. Read the current controls each time
// the menu opens, including changes made in the camera window and by the NYC clock.
window.wallpaperMenu = () => {
  const byId = (id) => document.getElementById(id);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const text = (element) => element.textContent.trim();
  const label = (input) => text(input.closest('label'));
  const toggle = (id, title = label(byId(id))) => ({ title, id, checked: byId(id).checked });
  const slider = (id, title) => ({ title, id, value: byId(id).value, max: byId(id).max });
  const group = (title, children) => ({ title, children });
  const info = (id) => ({ title: text(byId(id)) });
  const panels = {
    season: all('#seasons button').map((button) => ({
      title: button.getAttribute('aria-label'),
      id: button.id,
      checked: button.getAttribute('aria-pressed') === 'true',
    })),
    weather: [
      ...all('#weather input:enabled').map((input) => ({
        title: label(input),
        id: 'weather',
        value: input.value,
        checked: input.checked,
      })),
      info('report'),
    ],
    time: [
      { title: 'Now in New York', id: 'now', checked: byId('now').dataset.live === 'true' },
      { title: 'Cycle Time Presets', id: 'light' },
      slider('clock', 'Time'),
    ],
    crowds: [slider('people', 'People'), toggle('schedule'), info('routine')],
    sound: [
      toggle('sound', 'Spatial Audio'),
      slider('level', 'Volume'),
      {},
      ...all('#channels input').map((input) => toggle(input.id)),
      {},
      { title: 'All On', id: 'all' },
      { title: 'All Off', id: 'none' },
    ],
    about: [
      { title: 'Four Seasons at Columbia' },
      info('term'),
      info('routine'),
      { title: 'Campus Date', id: 'date', value: byId('date').value },
      toggle('schedule'),
      toggle('fauna'),
      {},
      { title: 'Reset All Settings', id: 'reset' },
    ],
  };
  const views = all('#chooseView optgroup').flatMap((section) => [
    { title: section.label },
    ...Array.from(section.children, (option) => ({
      title: option.label,
      id: 'chooseView',
      value: option.value,
      checked: option.selected,
    })),
  ]);
  return [
    group('View', views),
    { title: 'Next View', id: 'view' },
    { title: 'Reset Camera', id: 'home' },
    { title: byId('run').getAttribute('aria-label'), id: 'run' },
    {},
    ...all('#fan [data-panel]')
      .reverse()
      .map((button) => group(text(button), panels[button.dataset.panel])),
  ];
};

window.wallpaperAction = (id, value) => {
  const control = document.getElementById(id);
  if (id === 'weather') {
    Array.from(control.elements.mode)
      .find((input) => input.value === value)
      ?.click();
  } else if (value !== '') {
    control.value = value;
    control.dispatchEvent(new Event(control.type === 'range' ? 'input' : 'change', { bubbles: true }));
  } else {
    control.click();
  }
};
