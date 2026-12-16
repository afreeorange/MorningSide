import lettering from '../assets/textures/inscriptions.png';
import sheet0 from '../assets/textures/alma-mater/0.jpg';
import sheet1 from '../assets/textures/alma-mater/1.jpg';
import sheet2 from '../assets/textures/alma-mater/2.jpg';
import { rendering } from '../config/rendering.ts';
export function loadTextures(gl, { main, depth, loc }, note, invalidate) {
  function texture(i, filter = 9728) {
    gl.activeTexture(33984 + i);
    gl.bindTexture(3553, gl.createTexture());
    for (let [k, v] of [
      [10241, filter],
      [10240, filter],
      [10242, 33071],
      [10243, 33071],
    ])
      gl.texParameteri(3553, k, v);
  }
  function shadow(i, size) {
    texture(i, 9729);
    gl.texParameteri(3553, 34892, 34894);
    gl.texParameteri(3553, 34893, 515);
    gl.texImage2D(3553, 0, 33190, size, size, 0, 6402, 5125, null);
    let fb = gl.createFramebuffer();
    gl.bindFramebuffer(36160, fb);
    gl.framebufferTexture2D(36160, 36096, 3553, gl.getParameter(32873), 0);
    gl.drawBuffers([0]);
    gl.readBuffer(0);
    if (gl.checkFramebufferStatus(36160) !== 36053) throw Error('Depth buffer unavailable');
    return { fb, size };
  }
  const fixed = shadow(0, rendering.staticShadow),
    moving = shadow(1, rendering.crowdShadow);
  texture(2, 9729);
  // 4096 × 1024 Trajan Pro inscription sheet with both weights, independent of DOM load timing.
  gl.texImage2D(3553, 0, 6408, 1, 1, 0, 6408, 5121, new Uint8Array([0, 0, 0, 255]));
  function loadLettering() {
    const panel = new Image();
    panel.onload = () => {
      gl.activeTexture(33986);
      gl.texImage2D(3553, 0, 6408, 6408, 5121, panel);
      gl.generateMipmap(3553);
      gl.texParameteri(3553, 10241, 9987);
      const ext = gl.getExtension('EXT_texture_filter_anisotropic');
      if (ext)
        gl.texParameterf(
          3553,
          ext.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(8, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
        );
      gl.activeTexture(33987);
      pending--;
      invalidate();
    };
    panel.onerror = () => {
      pending--;
      note.textContent = 'Lettering could not load.';
    };
    panel.src = lettering;
  }
  texture(3);
  gl.texImage2D(3553, 0, 34836, 2, 512, 0, 6408, 5126, null);
  gl.useProgram(main);
  ['baked', 'actors', 'signs', 'motion', 'atlas0', 'atlas1', 'atlas2'].forEach((s, i) =>
    gl.uniform1i(loc(main, s), i),
  );
  gl.useProgram(depth);
  gl.uniform1i(loc(depth, 'motion'), 3);
  gl.enable(2929);
  gl.depthFunc(515);
  // Load the original JPGs locally. The temporary placeholders keep all sampler units complete.
  const surfaces = [sheet0, sheet1, sheet2];
  let pending = 4;
  for (let i = 0; i < 3; i++) {
    texture(i + 4, 9729);
    gl.texImage2D(3553, 0, 6408, 1, 1, 0, 6408, 5121, new Uint8Array([56, 63, 61, 255]));
    const photo = new Image();
    photo.onload = () => {
      gl.activeTexture(33988 + i);
      gl.texImage2D(3553, 0, 6408, 6408, 5121, photo);
      gl.generateMipmap(3553);
      gl.texParameteri(3553, 10241, 9987);
      const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
      if (aniso)
        gl.texParameterf(
          3553,
          aniso.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
        );
      gl.activeTexture(33987);
      pending--;
      invalidate();
    };
    photo.onerror = () => {
      pending--;
      note.textContent = 'A statue texture could not load.';
      invalidate();
    };
    photo.src = surfaces[i];
  }
  loadLettering();
  gl.activeTexture(33987);
  return { fixed, moving, ready: () => pending === 0 };
}
