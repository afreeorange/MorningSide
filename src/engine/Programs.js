import vert from '../shaders/scene.vert.glsl';
import shared from '../shaders/shared.glsl';
import skyV from '../shaders/sky.vert.glsl';
import skyColor from '../shaders/sky.frag.glsl';
import sceneColor from '../shaders/scene.frag.glsl';
import haloV from '../shaders/glow.vert.glsl';
import haloF from '../shaders/glow.frag.glsl';
export function programs(gl) {
  const frag = shared + sceneColor,
    skyF = shared + skyColor;
  function program(v, f) {
    let p = gl.createProgram();
    for (let [src, type] of [
      [v, 35633],
      [f, 35632],
    ]) {
      let sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, 35713)) throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, 35714)) throw Error(gl.getProgramInfoLog(p));
    return p;
  }
  const glow = program(haloV, haloF);
  let main = program(vert, frag),
    depth = program(vert, '#version 300 es\nprecision highp float;\nvoid main(){}'),
    sky = program(skyV, skyF);
  let loc = (p, s) => gl.getUniformLocation(p, s);
  return { main, depth, sky, glow, loc };
}
