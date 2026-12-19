export function setupRenderer(state) {
  const {
    advanceWeather,
    actors,
    life,
    gl,
    pose,
    lighting,
    matrix,
    mul,
    shadows,
    fixed,
    campus,
    winter,
    flowers,
    foliage,
    moving,
    crowd,
    cast,
    critters,
    cartMesh,
    blanket,
    canvas,
    cameraPose,
    sin,
    cos,
    unit,
    cross,
    up,
    max,
    $,
    mirrorPass,
    spatial,
    uniformWeather,
    draw,
    litter,
    air,
    glow,
    halos,
    strings,
    wireVAO,
    lightCount,
    atmosphere,
  } = state;
  function render(t) {
    advanceWeather(t);
    actors(t);
    life(t);
    gl.activeTexture(33987);
    gl.texSubImage2D(3553, 0, 0, 0, 2, 512, 6408, 5126, pose);
    if (state.refresh) {
      lighting();
      state.updateSky();
      const wide = state.camera === 14 || state.camera === 5 || state.camera === 6 || state.camera >= 21;
      state.lightVP = wide
        ? matrix([0, 6, 12], mul(state.sun, -1), 194, 182, true)
        : matrix([0, 6, 24], mul(state.sun, -1), 117, 109, true);
      if (state.camera >= 27) {
        const lerner = state.camera <= 28;
        const focus = lerner ? [-65, 7, 120] : [0, 10, 127];
        const span = lerner ? 43 : 58;
        state.lightVP = matrix(focus, mul(state.sun, -1), span, span, true);
      } else if (state.camera === 13 || state.camera >= 24)
        state.lightVP = matrix(
          [-93.8, 0, 40],
          mul(state.sun, -1),
          state.camera === 13 ? 28 : 16,
          state.camera === 13 ? 24 : 16,
          true,
        );
      else if (state.camera >= 21)
        state.lightVP = matrix(
          [state.camera === 23 ? 0 : 62, 9, 133],
          mul(state.sun, -1),
          state.camera === 21 ? 78 : 37,
          state.camera === 21 ? 70 : 36,
          true,
        );
      shadows(fixed, t, [
        campus,
        ...(state.season === 3
          ? state.snow > 0.45
            ? [winter]
            : []
          : state.season < 2
            ? [flowers, foliage]
            : [foliage]),
      ]);
      state.refresh = false;
    }
    shadows(moving, t, [crowd, cast, critters, cartMesh, blanket]);
    gl.bindFramebuffer(36160, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(16640);
    const { eye, az, pitch, fov } = cameraPose(t);

    let f = [sin(az) * cos(pitch), sin(pitch), -cos(az) * cos(pitch)],
      r = unit(cross(f, up)),
      u = cross(r, f);
    let aspect = canvas.width / canvas.height,
      h = (fov * max(1, 0.72 / aspect)) / state.zoom,
      w = h * aspect;
    const sceneVP = state.camera === 14 ? matrix(eye, f, w * 285, h * 285, true) : matrix(eye, f, w, h);
    const conceal = state.camera !== 14 || state.yaw !== 0 || state.tilt !== 0 || state.zoom !== 1;
    if ($('#plan').hidden !== conceal) $('#plan').hidden = conceal;
    const level = [0, 2, 3, 10, 11, 15, 19].includes(state.camera)
      ? -2.16
      : state.camera === 7 || state.camera === 1
        ? 2.16
        : -3.755;
    mirrorPass(t, eye, f, r, u, w, h, level);
    spatial(t, eye, r);
    for (let prog of [state.sky, state.main]) {
      gl.useProgram(prog);
      uniformWeather(prog);
      gl.uniform1f(state.loc(prog, 'mirrorPass'), 0);
      gl.uniform1f(state.loc(prog, 'wetness'), state.readyMirror && state.pref.details ? state.wet : 0);
      gl.uniform1f(state.loc(prog, 'waterline'), level);
      gl.uniform3fv(state.loc(prog, 'viewport'), [canvas.width, canvas.height, 0]);
      gl.uniform1f(state.loc(prog, 'plan'), state.camera === 14 ? 1 : 0);
      gl.uniform1i(state.loc(prog, 'season'), state.season);
      gl.uniform3fv(state.loc(prog, 'eye'), eye);
      gl.uniform3fv(state.loc(prog, 'sun'), state.sun);
      gl.uniform1f(state.loc(prog, 'dusk'), state.dusk);
      gl.uniform1f(state.loc(prog, 'night'), state.night);
      gl.uniform1f(state.loc(prog, 'lamplight'), state.lamplight);
      gl.uniform1f(state.loc(prog, 'quiet'), state.quiet);
      gl.uniform1f(state.loc(prog, 'time'), t);
      if (prog === state.sky) {
        gl.uniformMatrix3fv(state.loc(state.sky, 'axes'), false, [...mul(r, w), ...mul(u, h), ...f]);
        gl.bindVertexArray(null);
        gl.drawArrays(4, 0, 3);
      } else {
        gl.uniformMatrix4fv(state.loc(state.main, 'vp'), false, sceneVP);
        gl.uniformMatrix4fv(state.loc(state.main, 'lightVP'), false, state.lightVP);
        draw(campus);
        draw(cartMesh);
        draw(blanket);
        draw(crowd);
        draw(cast);
        draw(critters);
        if (state.season === 3) {
          if (state.snow > 0.45) draw(winter);
        } else draw(foliage);
        if (state.season < 2) draw(flowers);
        if (state.pref.details && (state.season === 0 || state.season === 2)) draw(litter);
        draw(air);
        state.drawAtriumGlass();
        if (state.lamplight > 0.001) {
          gl.useProgram(glow);
          gl.uniform1f(state.loc(glow, 'lamplight'), state.lamplight);
          gl.uniform1f(state.loc(glow, 'quiet'), state.quiet);
          gl.uniformMatrix4fv(state.loc(glow, 'vp'), false, sceneVP);
          gl.uniformMatrix3fv(state.loc(glow, 'axes'), false, [...r, ...u, ...f]);
          gl.enable(3042);
          gl.blendFunc(1, 1);
          gl.depthMask(false);
          draw(halos);
          if (state.season === 3) {
            gl.useProgram(strings);
            gl.uniformMatrix4fv(state.loc(strings, 'vp'), false, sceneVP);
            gl.uniform1f(state.loc(strings, 'pixels'), canvas.height / (2 * h));
            gl.uniform1f(state.loc(strings, 'power'), state.lamplight);
            gl.bindVertexArray(wireVAO);
            gl.drawArrays(0, 0, lightCount);
          }
          gl.depthMask(true);
          gl.disable(3042);
        }
      }
    }
    atmosphere(t, eye, f, h, sceneVP);
  }
  Object.assign(state, { render });
}
