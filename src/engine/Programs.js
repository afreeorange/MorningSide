import scene_vertShader from '../shaders/scene.vert.glsl';
import sharedShader from '../shaders/shared.glsl';
import sky_vertShader from '../shaders/sky.vert.glsl';
import sky_fragShader from '../shaders/sky.frag.glsl';
import scene_fragShader from '../shaders/scene.frag.glsl';
import glow_vertShader from '../shaders/glow.vert.glsl';
import glow_fragShader from '../shaders/glow.frag.glsl';
import twinkle_vertShader from '../shaders/twinkle.vert.glsl';
import twinkle_fragShader from '../shaders/twinkle.frag.glsl';
export function setupPrograms(state) {
  const { wallLights, gl, bulbsXYZ } = state;
  const vert = scene_vertShader;

  const shared = sharedShader;

  const skyV = sky_vertShader;

  const skyF = shared + sky_fragShader;

  // Build local light groups from the actual wall mounts once, at scene creation.
  // Only fragments near an entrance need the contribution of its fixtures.
  function wallSpill() {
    const groups = new Map();
    for (const lamp of wallLights) {
      const [x, y, z] = lamp,
        key = Math.round(x / 25) + ',' + Math.round(z / 25);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(lamp);
    }
    const xyz = (p) => 'vec3(' + p.map((x) => x.toFixed(4)).join(',') + ')';
    let code = '';
    for (const group of groups.values()) {
      const mid = [0, 1, 2].map((i) => group.reduce((s, l) => s + l[i], 0) / group.length);
      const ext = mid.map((m, i) => Math.max(...group.map((l) => Math.abs(m - l[i]) + 3.35 * l[3])));
      code += 'if(all(lessThan(abs(P-' + xyz(mid) + '),' + xyz(ext) + '))){vec3 dp;';
      for (const [x, y, z, k] of group) {
        code += 'dp=(P-' + xyz([x, y, z]) + ')/' + k.toFixed(3) + ';spill+=.97*exp(-.61*dot(dp,dp));';
      }
      code += '}';
    }
    return code;
  }
  const frag = shared + scene_fragShader.replace('/* WALL_LIGHTS */', wallSpill());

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
  const glow = program(glow_vertShader, glow_fragShader);

  let main = program(vert, frag),
    depth = program(vert, '#version 300 es\nprecision highp float;\nvoid main(){}'),
    sky = program(skyV, skyF);
  // A single depth-tested draw for the entire avenue. Subpixel lights fade at distance.
  const strings = program(twinkle_vertShader, twinkle_fragShader);

  const wireVAO = gl.createVertexArray(),
    lightCount = bulbsXYZ.length / 4;
  gl.bindVertexArray(wireVAO);
  gl.bindBuffer(34962, gl.createBuffer());
  gl.bufferData(34962, new Float32Array(bulbsXYZ), 35044);
  bulbsXYZ.length = 0;
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, 5126, false, 16, 0);
  gl.bindVertexArray(null);

  Object.assign(state, { program, glow, strings, wireVAO, lightCount });
  Object.defineProperties(state, {
    main: {
      get: () => main,
      set: (value) => {
        main = value;
      },
    },
    depth: {
      get: () => depth,
      set: (value) => {
        depth = value;
      },
    },
    sky: {
      get: () => sky,
      set: (value) => {
        sky = value;
      },
    },
  });
}
