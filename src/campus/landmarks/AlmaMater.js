import part0URL from '../../assets/models/part-0.bin';
import part1URL from '../../assets/models/part-1.bin';
import part2URL from '../../assets/models/part-2.bin';
import part3URL from '../../assets/models/part-3.bin';
export function setupAlmaMater(state) {
  const { point, box } = state;
  // Alma Mater. Four native scan sections, retaining the original UV seams.
  // Only the irregular paving outside the plinth has been cropped.
  const bronzeData = [
    [30075, 158796, 0, part0URL.split(',')[1]],
    [36667, 171795, 1, part1URL.split(',')[1]],
    [4761, 9018, 0, part2URL.split(',')[1]],
    [4921, 10947, 2, part3URL.split(',')[1]],
  ];
  for (const [vertices, count, sheet, encoded] of bronzeData) {
    const src = atob(encoded),
      bytes = new Uint8Array(src.length);
    for (let i = 0; i < src.length; i++) bytes[i] = src.charCodeAt(i);
    const v = new Int16Array(bytes.buffer, 0, 8 * vertices),
      f = new Uint16Array(bytes.buffer, 16 * vertices);
    for (let i = 0; i < count; i++) {
      let j = f[i] * 8;
      point(
        [v[j] / 6200, v[j + 1] / 6200, v[j + 2] / 6200],
        [v[j + 3] / 32766, v[j + 4] / 32766, v[j + 5] / 32766],
        [0.5 + v[j + 6] / 64000, 0.5 - v[j + 7] / 64000, 0],
        30 + sheet,
      );
    }
  }
  bronzeData.length = 0;
  box(0, 0.054, -0.022, 2.93, 0.108, 3.01, 0xbdb4a5, 2);
  box(0, 0.146, -0.021, 2.804, 0.094, 2.88, 0xd2c7b3, 2);
  box(0, 0.474, -0.066, 2.7, 0.6, 2.705, 0xc8bda9, 2);
  box(0, 0.759, -0.062, 2.736, 0.055, 2.739, 0xdcd1bc, 2);
  box(0, 0.923, -0.028, 2.423, 0.347, 2.54, 0xbdb29e, 2);
  box(0, 1.326, 0, 2.179, 0.48, 2.322, 0x423f42);
}
