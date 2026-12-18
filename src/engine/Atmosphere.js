import { miniature } from '../config/rendering.ts';
import atmosphere_vertShader from '../shaders/atmosphere.vert.glsl';
import atmosphere_fragShader from '../shaders/atmosphere.frag.glsl';
export function setupAtmosphere(state) {
  const { gl, program, rand, wrap, sin, ground, abs, activeSlots, pose, cos, cartMesh, canvas } = state;
  function uniformWeather(p) {
    const m = miniature;
    // Neutral values restore the original look without recompiling either pass.
    const surface = state.loc(p, 'surfaceStyle');
    const light = state.loc(p, 'lightStyle');
    if (m.enabled) {
      gl.uniform4f(surface, m.softness, m.grain, m.joints, m.foliage);
      gl.uniform4f(light, m.shadowRadius, m.fill, m.warmth, m.haze);
    } else {
      gl.uniform4f(surface, 0, 1, 1, 1);
      gl.uniform4f(light, 1, 0, 0, 1);
    }
    gl.uniform1f(state.loc(p, 'graduating'), state.dayState.term === 'Commencement week' ? 1 : 0);
    gl.uniform1f(state.loc(p, 'studying'), state.dayState.study ? 1 : 0);
    gl.uniform3fv(state.loc(p, 'climate'), [
      state.conditions.rain ? 1 : 0,
      state.pref.details ? state.snow : state.conditions.snow ? 0.65 : 0,
      state.conditions.cloud,
    ]);
    gl.uniform1f(state.loc(p, 'detail'), state.pref.details ? 1 : 0);
  }
  // Soft exhalations, steam from the cart, and precipitation local to each viewpoint.
  const mist = program(atmosphere_vertShader, atmosphere_fragShader);

  const moteVAO = gl.createVertexArray(),
    moteBuf = gl.createBuffer();
  gl.bindVertexArray(moteVAO);
  gl.bindBuffer(34962, moteBuf);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, 5126, false, 16, 0);
  const motes = new Float32Array(4 * 18000);
  const particleSeed = Array.from({ length: 16200 }, () => [
    rand(-1, 1),
    rand(0, 29),
    rand(-1, 1),
    rand(0.76, 1.3),
  ]);
  function atmosphere(t, eye, f, h, sceneVP) {
    if (state.camera === 14) return;
    let i = 0;
    function addMote(x, y, z, k) {
      motes[i++] = x;
      motes[i++] = y;
      motes[i++] = z;
      motes[i++] = k;
    }
    if (state.conditions.rain || state.conditions.snow) {
      const rain = state.conditions.rain,
        dist = eye[1] > 40 ? 79 : 31;
      for (let j = 0; j < (rain ? 16200 : 6200); j++) {
        const [a, b, c, s] = particleSeed[j],
          y = wrap(b - t * (rain ? 12.68 : 1.17) * s, 29) - 4;
        const x = eye[0] + a * dist + f[0] * dist * 0.54 + sin(t * 0.77 + b) * 0.49 - 0.19 * y;
        const z = eye[2] + c * dist + f[2] * dist * 0.54 + 0.64 * sin(t * 0.47 + b);
        if ((y < ground(z) && abs(x) < 16) || y < -3.78) continue;
        addMote(x, y, z, rain ? 2 : 0.8);
      }
    }
    if (
      state.pref.details &&
      state.season === 3 &&
      state.conditions.temp < 6.5 &&
      state.minutes < 690 &&
      state.minutes > 260
    ) {
      for (const id of activeSlots) {
        let k = id * 8,
          x = pose[k],
          y = pose[k + 1],
          z = pose[k + 2],
          a = pose[k + 3],
          s = pose[k + 4];
        for (let j = 0; j < 3; j++) {
          let p = wrap(t + 0.9 * id - j * 0.09, 3.1);
          if (p < 1)
            addMote(
              x + sin(a) * (0.36 + 0.34 * p) + p * 0.1,
              y + 1.508 * s + p * 0.25,
              z + cos(a) * (0.36 + 0.34 * p),
              -0.084 - 0.333 * p,
            );
        }
      }
    }
    if (cartMesh.count)
      for (let j = 0; j < 9; j++) {
        const u = wrap(t * 0.66 + j / 9, 1);
        addMote(17.39 + 0.063 * sin(u * 5 + t), -2.367 + 0.54 * u, 27.12, -0.07 - 0.33 * u);
      }
    if (!i) return;
    gl.useProgram(mist);
    gl.bindVertexArray(moteVAO);
    gl.bindBuffer(34962, moteBuf);
    gl.bufferData(34962, motes.subarray(0, i), 35040);
    gl.uniform1f(state.loc(mist, 'pixels'), canvas.height / (2 * h));
    gl.uniformMatrix4fv(state.loc(mist, 'vp'), false, sceneVP);
    gl.enable(3042);
    gl.blendFunc(770, 771);
    gl.depthMask(false);
    gl.drawArrays(0, 0, i / 4);
    gl.depthMask(true);
    gl.disable(3042);
  }

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  Object.assign(state, { uniformWeather, atmosphere, dot });
}
