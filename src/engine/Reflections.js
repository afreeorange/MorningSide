export function setupReflections(state) {
  const { gl, texture, canvas, clamp, mul, draw, campus, foliage, cartMesh } = state;
  // Mirror only the dominant horizontal plane of a view. Smaller puddles inherit the
  // reflected sky and lamp spill where the terrace height differs.
  let reflectAt = -100,
    mirrorKey = '',
    readyMirror = false;
  const mirror = gl.createFramebuffer(),
    mirrorZ = gl.createRenderbuffer(),
    mirrorColor = gl.createTexture();
  texture(8, 9729);
  const placeholder = gl.getParameter(32873);
  gl.texImage2D(3553, 0, 6408, 1, 1, 0, 6408, 5121, new Uint8Array([0, 0, 0, 255]));
  gl.activeTexture(33987);
  function mirrorPass(t, eye, f, r, u, w, h, level) {
    if (state.wet < 0.02 || state.camera === 14 || !state.pref.details) return;
    const key = [state.camera, state.yaw, state.tilt, state.zoom, canvas.width, canvas.height].join(',');
    if (t >= reflectAt && t - reflectAt < 0.18 && key === mirrorKey) return;
    reflectAt = t;
    mirrorKey = key;
    const width = 768,
      height = clamp(Math.round((768 * h) / w), 260, 1240);
    gl.activeTexture(33992);
    gl.bindFramebuffer(36160, mirror);
    if (mirrorSize !== height) {
      gl.bindTexture(3553, mirrorColor);
      for (const [p, v] of [
        [10240, 9729],
        [10241, 9729],
        [10242, 33071],
        [10243, 33071],
      ])
        gl.texParameteri(3553, p, v);
      gl.texImage2D(3553, 0, 6408, width, height, 0, 6408, 5121, null);
      gl.framebufferTexture2D(36160, 36064, 3553, mirrorColor, 0);
      gl.bindRenderbuffer(36161, mirrorZ);
      gl.renderbufferStorage(36161, 33189, width, height);
      gl.framebufferRenderbuffer(36160, 36096, 36161, mirrorZ);
      readyMirror = gl.checkFramebufferStatus(36160) === 36053;
      mirrorSize = height;
    }
    gl.bindTexture(3553, placeholder);
    if (readyMirror) {
      gl.viewport(0, 0, width, height);
      gl.clear(16640);
      const vp = state.matrix(eye, f, w, h),
        flip = (v) => [v[0], -v[1], v[2]];
      for (let i = 0; i < 4; i++) {
        vp[12 + i] += 2 * level * vp[4 + i];
        vp[4 + i] *= -1;
      }
      for (const prog of [state.sky, state.main]) {
        gl.useProgram(prog);
        state.uniformWeather(prog);
        gl.uniform1i(state.loc(prog, 'season'), state.season);
        gl.uniform3fv(state.loc(prog, 'sun'), state.sun);
        gl.uniform3fv(state.loc(prog, 'eye'), [eye[0], 2 * level - eye[1], eye[2]]);
        for (const [k, v] of Object.entries({
          dusk: state.dusk,
          night: state.night,
          lamplight: state.lamplight,
          quiet: state.quiet,
          plan: 0,
          time: t,
          mirrorPass: 1,
          waterline: level,
        }))
          gl.uniform1f(state.loc(prog, k), v);
        if (prog === state.sky) {
          gl.uniformMatrix3fv(state.loc(state.sky, 'axes'), false, [
            ...flip(mul(r, w)),
            ...flip(mul(u, h)),
            ...flip(f),
          ]);
          gl.bindVertexArray(null);
          gl.drawArrays(4, 0, 3);
        } else {
          gl.uniformMatrix4fv(state.loc(state.main, 'vp'), false, vp);
          gl.uniformMatrix4fv(state.loc(state.main, 'lightVP'), false, state.lightVP);
          draw(campus);
          if (state.season !== 3) draw(foliage);
          draw(cartMesh);
          state.drawAtriumGlass();
        }
      }
    }
    gl.bindFramebuffer(36160, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.bindTexture(3553, readyMirror ? mirrorColor : placeholder);
    gl.activeTexture(33987);
  }
  let mirrorSize = 0;
  Object.assign(state, { mirrorPass });
  Object.defineProperties(state, {
    reflectAt: {
      get: () => reflectAt,
      set: (value) => {
        reflectAt = value;
      },
    },
    readyMirror: {
      get: () => readyMirror,
      set: (value) => {
        readyMirror = value;
      },
    },
  });
}
