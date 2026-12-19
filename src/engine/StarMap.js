import catalog from '../assets/stars.json';
import { celestialFrame, skyTime } from '../environment/Celestial.js';

// Bake the fixed J2000 sky once. Face order and projection follow WebGL's cube sampler.
// Draw across face boundaries so no star gets clipped by a seam.
function starMap(gl) {
  const size = 768;
  gl.activeTexture(gl.TEXTURE0 + 9);
  const target = gl.TEXTURE_CUBE_MAP;
  gl.bindTexture(target, gl.createTexture());
  const pixels = new Uint8ClampedArray(size * size * 4);
  for (let face = 0; face < 6; face++) {
    pixels.fill(0);
    for (const [ra, dec, mag, bv] of catalog) {
      const a = (ra * Math.PI) / 180,
        b = (dec * Math.PI) / 180;
      const x = Math.cos(a) * Math.cos(b),
        y = Math.sin(a) * Math.cos(b),
        z = Math.sin(b);
      const [s, t, q] = [
        [-z, -y, x],
        [z, -y, -x],
        [x, z, y],
        [x, -z, -y],
        [x, -y, z],
        [-x, -y, -z],
      ][face];
      if (q < 0.56) continue;
      const cx = ((s / q + 1) * size) / 2 - 0.5,
        cy = ((t / q + 1) * size) / 2 - 0.5;
      const bright = Math.min(1, Math.pow(10, -0.19 * (mag - 0.5)));
      const warm = Math.max(0, Math.min(1, (bv + 0.25) / 1.9));
      const width = (0.48 + 0.37 * bright) / q;
      for (let j = Math.max(0, Math.floor(cy) - 5); j <= Math.min(size - 1, cy + 5); j++) {
        for (let i = Math.max(0, Math.floor(cx) - 5); i <= Math.min(size - 1, cx + 5); i++) {
          const r2 = ((i - cx) ** 2 + (j - cy) ** 2) / (width * width);
          const value = 255 * bright * (Math.exp(-0.5 * r2) + 0.08 * bright * Math.exp(-0.09 * r2));
          const index = 4 * (j * size + i);
          pixels[index] += value * (0.76 + 0.24 * warm);
          pixels[index + 1] += value * (0.89 - 0.11 * warm);
          pixels[index + 2] += value * (1 - 0.47 * warm);
        }
      }
    }
    gl.texImage2D(
      gl.TEXTURE_CUBE_MAP_POSITIVE_X + face,
      0,
      gl.RGBA,
      size,
      size,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array(pixels.buffer),
    );
  }
  gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.activeTexture(gl.TEXTURE0 + 3);
}

export function setupStarMap(state) {
  const { gl, sky, loc } = state;
  starMap(gl);
  gl.useProgram(sky);
  gl.uniform1i(loc(sky, 'starMap'), 9);
  let previous;
  // Both the wet-ground reflection and the main pass use this program.
  state.updateSky = () => {
    const stamp = skyTime(state);
    if (stamp === previous) return;
    previous = stamp;
    const { axes, moon, sunlight, radius } = celestialFrame(stamp);
    gl.useProgram(sky);
    gl.uniformMatrix3fv(loc(sky, 'equatorial'), false, axes);
    gl.uniform3fv(loc(sky, 'moon'), moon);
    gl.uniform3fv(loc(sky, 'sunlight'), sunlight);
    gl.uniform1f(loc(sky, 'moonRadius'), radius);
  };
}
