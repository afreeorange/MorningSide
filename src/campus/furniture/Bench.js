import benchURL from '../../assets/models/bench.bin';
import { campusSettings } from '../../config/campus.ts';
export function setupBench(state) {
  const { point } = state;
  // Stone_Bench.usdz / Object_0, 596 UV vertices and all 660 triangles.
  // Scale the stone seat to campus pedestrian height. UV origin is lower left in USD.
  const benchData = new Int16Array(
    Uint8Array.from(atob(benchURL.split(',')[1]), (c) => c.charCodeAt(0)).buffer,
  );
  function stoneBench(x, y, z, angle) {
    state.off = [x, y, z];
    state.turn = angle;
    state.scale = campusSettings.benchScale;
    for (let k = 596 * 8; k < benchData.length; k++) {
      const j = benchData[k] * 8,
        d = benchData;
      point(
        [d[j] / 12000, d[j + 1] / 12000, d[j + 2] / 12000],
        [d[j + 3] / 32000, d[j + 4] / 32000, d[j + 5] / 32000],
        [d[j + 6] / 16000, 1 - d[j + 7] / 16000, 0],
        42,
      );
    }
    state.turn = 0;
    state.scale = 1;
    state.off = [0, 0, 0];
  }

  Object.assign(state, { stoneBench });
}
