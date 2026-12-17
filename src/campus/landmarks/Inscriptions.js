import trajanLetters from '../../assets/lettering/trajan.json';
export function setupInscriptions(state) {
  const { min, max, panel } = state;
  // Stone and bronze inscriptions in the page's embedded Trajan Pro.
  const carved = trajanLetters;
  function legend(label, x, y, z, height, c, project) {
    const pieces = Array.from(label, (ch) => {
      const g = carved['JOHNAYBUTELRISCMQVG'.indexOf(ch)];
      if (!g) return [[], 0, 344];
      let minX = 2000,
        maxX = -100;
      for (let j = 0; j < g.length; j += 6)
        for (let i = 2; i < 6; i++) {
          minX = min(minX, g[j + i]);
          maxX = max(maxX, g[j + i]);
        }
      return [g, minX, maxX - minX + 99];
    });
    const s = height / 720;
    let pen = x - (pieces.reduce((a, b) => a + b[2], 0) - 99) * s * 0.5;
    for (const [g, left, w] of pieces) {
      const at = (u, v) =>
        project ? project(pen + (u - left) * s, y + v * s) : [pen + (u - left) * s, y + v * s, z];
      for (let j = 0; j < g.length; j += 6) {
        const [a, b, l, r, R, L] = g.slice(j, j + 6);
        panel(at(l, a), at(r, a), at(R, b), at(L, b), c, [0, 0, 1]);
      }
      pen += s * w;
    }
  }

  Object.assign(state, { legend });
}
