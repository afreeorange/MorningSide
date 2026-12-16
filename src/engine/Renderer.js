import { seasons } from '../config/seasons.ts';
import { mul, matrix } from '../engine/math.js';
import { createGeometry } from './Geometry.js';
import { buildCampus } from '../campus/Campus.js';
import { createCrowd } from '../people/Crowd.js';
import { particles } from '../environment/Particles.js';
import { lighting } from '../environment/Lighting.js';
import { cameraFrame } from './Camera.js';
import { loadTextures } from './Textures.js';
import { programs } from './Programs.js';
export function createRenderer(gl, canvas, note, state) {
  const geo = createGeometry(gl);
  const { draw } = geo;
  const { campus, halos, winter, flowers, foliage, litter } = buildCampus(geo);
  const { people, crowd, cuts, pose, update } = createCrowd(geo);
  const air = particles(geo);
  geo.release();
  const shaders = programs(gl);
  const { main, depth, sky, glow, loc } = shaders;
  const { fixed, moving, ready } = loadTextures(gl, shaders, note, () => (state.dirty = true));
  let lightVP, sun, dusk, night, lamplight, quiet;
  function shadows(buf, t, objs) {
    gl.bindFramebuffer(36160, buf.fb);
    gl.viewport(0, 0, buf.size, buf.size);
    gl.clear(256);
    gl.useProgram(depth);
    gl.uniform1i(loc(depth, 'season'), state.season);
    gl.uniform1f(loc(depth, 'time'), t);
    gl.uniformMatrix4fv(loc(depth, 'vp'), false, lightVP);
    objs.forEach(draw);
  }
  function render(t) {
    const { season, minutes, headcount } = state;
    crowd.count = cuts[headcount];
    update(t, headcount);
    gl.texSubImage2D(3553, 0, 0, 0, 2, 512, 6408, 5126, pose);
    if (state.refresh) {
      ({ sun, dusk, night, lamplight, quiet } = lighting(season, minutes));
      lightVP = matrix([0, 6, 9], mul(sun, -1), 75, 64, true);
      shadows(fixed, t, [campus, ...(season === 3 ? [winter] : season < 2 ? [flowers, foliage] : [foliage])]);
      state.refresh = false;
    }
    shadows(moving, t, [crowd]);
    gl.bindFramebuffer(36160, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(16640);
    const { eye, f, r, u, h, w } = cameraFrame(canvas, state, t);
    for (let prog of [sky, main]) {
      gl.useProgram(prog);
      gl.uniform1i(loc(prog, 'season'), season);
      gl.uniform3fv(loc(prog, 'eye'), eye);
      gl.uniform3fv(loc(prog, 'sun'), sun);
      gl.uniform1f(loc(prog, 'dusk'), dusk);
      gl.uniform1f(loc(prog, 'night'), night);
      gl.uniform1f(loc(prog, 'lamplight'), lamplight);
      gl.uniform1f(loc(prog, 'quiet'), quiet);
      gl.uniform1f(loc(prog, 'time'), t);
      if (prog === sky) {
        gl.uniformMatrix3fv(loc(sky, 'axes'), false, [...mul(r, w), ...mul(u, h), ...f]);
        gl.bindVertexArray(null);
        gl.drawArrays(4, 0, 3);
      } else {
        const palette = seasons[season];
        gl.uniform3fv(loc(main, 'lawn'), palette.lawn);
        gl.uniform3fv(loc(main, 'leafShade'), palette.leafShade);
        gl.uniform3fv(loc(main, 'leafLight'), palette.leafLight);
        gl.uniformMatrix4fv(loc(main, 'vp'), false, matrix(eye, f, w, h));
        gl.uniformMatrix4fv(loc(main, 'lightVP'), false, lightVP);
        draw(campus);
        draw(crowd);
        if (season === 3) draw(winter);
        else draw(foliage);
        if (season < 2) draw(flowers);
        if (season === 0 || season === 2) draw(litter);
        draw(air);
        if (lamplight > 0.001) {
          gl.useProgram(glow);
          gl.uniform1f(loc(glow, 'lamplight'), lamplight);
          gl.uniform1f(loc(glow, 'quiet'), quiet);
          gl.uniformMatrix4fv(loc(glow, 'vp'), false, matrix(eye, f, w, h));
          gl.uniformMatrix3fv(loc(glow, 'axes'), false, [...r, ...u, ...f]);
          gl.enable(3042);
          gl.blendFunc(1, 1);
          gl.depthMask(false);
          draw(halos);
          gl.depthMask(true);
          gl.disable(3042);
        }
      }
    }
  }
  return { render, ready, capacity: people.length };
}
