export function keyboard($, state, { wake, view, settings }) {
  window.onkeydown = (e) => {
    if (e.target.closest?.('.lil-gui') || e.metaKey || e.ctrlKey || e.altKey) return;
    wake();
    const shortcut = { d: 5, b: 6, t: 7 }[e.key.toLowerCase()];
    if (shortcut !== undefined) {
      view(shortcut);
      return;
    }
    if (e.key.toLowerCase() === 'a') {
      view(2);
      return;
    }
    if (['1', '2', '3', '4'].includes(e.key)) {
      settings(+e.key - 1, state.headcount);
      return;
    }
    if (['-', '_', '+', '='].includes(e.key)) {
      settings(state.season, state.headcount + (['-', '_'].includes(e.key) ? -10 : 10));
      return;
    }
    if (e.target.tagName === 'BUTTON' && e.key === ' ') return;
    let id = { v: 'view', ' ': 'run', l: 'light', f: 'full', r: 'home' }[e.key.toLowerCase()];
    if (id && !e.repeat) {
      e.preventDefault();
      $('#' + id).click();
    }
  };
}
