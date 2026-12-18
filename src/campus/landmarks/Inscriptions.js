import trajanLetters from '../../assets/lettering/trajan.json';
import chapelLetters from '../../assets/lettering/chapel.json';
export function setupInscriptions(state) {
  const { min, max, panel } = state;
  // Stone and bronze inscriptions in the page's embedded Trajan Pro.
  // Reuse the chapel's D and a short serif F for Alfred Lerner Hall.
  const carved = [
    ...trajanLetters,
    chapelLetters[9],
    [
      0, 30, 15, 277, 218, 74, 30, 74, 74, 218, 194, 98, 74, 664, 98, 194, 194, 98, 664, 720, 98, 194, 179,
      25, 674, 720, 142, 505, 505, 142, 570, 674, 473, 505, 505, 414, 349, 394, 165, 430, 430, 165, 282, 349,
      399, 430, 430, 357, 394, 449, 357, 430, 430, 403,
    ],
  ];
  function legend(label, x, y, z, height, c, project) {
    const pieces = Array.from(label, (ch) => {
      const g = carved['JOHNAYBUTELRISCMQVGDF'.indexOf(ch)];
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
