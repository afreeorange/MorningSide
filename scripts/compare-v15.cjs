// Run against trusted project files only. A recording WebGL stub checks drawing
// inputs for the original and rebuilt scene under the same clock and random seed.
// This does not compile shaders, decode textures or perform pixel comparisons.
const fs = require('fs'),
  vm = require('vm'),
  crypto = require('crypto');
function run(file) {
  const src = fs
    .readFileSync(file, 'utf8')
    .split(/<script[^>]*>/i)
    .pop()
    .split('</script>')[0];
  const sha = (v) => crypto.createHash('sha256').update(v).digest('hex');
  let id = 1,
    tex,
    calls = [],
    uploads = [],
    shaders = [],
    atlas = [],
    tick;
  const GL = new Proxy(
    {},
    {
      get:
        (_, name) =>
        (...args) => {
          if (name === 'getExtension') return null;
          if (name === 'getParameter') return tex;
          if (name === 'getShaderParameter' || name === 'getProgramParameter') return true;
          if (name === 'checkFramebufferStatus') return 36053;
          if (name === 'bindTexture') tex = args[1];
          if (name === 'shaderSource') shaders.push(sha(args[1].trim()));
          if (name === 'bufferData') uploads.push([args[1].byteLength, sha(args[1])]);
          if (name.startsWith('draw') || name.startsWith('uniform')) calls.push([name, ...args]);
          return name.startsWith('create') || name == 'getUniformLocation' ? { id: id++ } : undefined;
        },
    },
  );
  let pen = {
    save() {},
    restore() {},
    translate(x, y) {
      this.x = x;
      this.y = y;
    },
    scale(w) {
      this.w = w;
    },
    measureText() {
      return { width: 1 };
    },
    fillText(s) {
      atlas.push([s, this.y, parseInt(this.font), this.w, this.x]);
    },
    fillRect() {},
  };
  let loaded = [],
    seq = 0;
  class Image {
    set src(v) {
      this.num = seq++ % 5;
      loaded.push(this);
    }
  }
  let board = { getContext: () => pen },
    els = {},
    document = {
      querySelector: (s) =>
        (els[s] ??= { getContext: () => GL, addEventListener() {}, setAttribute() {}, blur() {}, style: {} }),
      createElement: () => board,
      addEventListener() {},
      body: { classList: { remove() {} } },
      documentElement: {},
    },
    window = { addEventListener() {} },
    innerWidth = 1440,
    innerHeight = 900,
    devicePixelRatio = 1,
    setTimeout = () => {};
  for (let x of ['#drawer', '#scenePane', '#soundPane']) document.querySelector(x).hidden = true;
  document.body.classList.toggle = () => {};
  const context = {
    document,
    window,
    Image,
    innerWidth,
    innerHeight,
    devicePixelRatio,
    requestAnimationFrame: (f) => (tick = f),
    setTimeout,
    clearTimeout() {},
    atob,
    console,
    localStorage: {
      getItem: (key) =>
        key.includes('campus') ? JSON.stringify({ weather: 'clear', channels: Array(8).fill(true) }) : null,
      setItem() {},
    },
  };
  context.self = context;
  vm.runInNewContext('Math.random=()=>0.45;Date.now=()=>1797455820000;' + src, context, { filename: file });
  for (let im of loaded) im.onload();
  let passes = [];
  for (let i = 0; i < 27; i++) {
    const choose = els['#chooseView'];
    choose.value = String(i);
    choose.onchange({ target: choose });
    calls = [];
    tick(1000 + i * 50);
    passes.push([els['#view span'].textContent, calls.length, sha(JSON.stringify(calls))]);
  }
  return { uploads, shaders, passes };
}
try {
  const a = run('references/LowSteps-v15.html'),
    b = run('dist/index.html');
  for (let key of Object.keys(a)) {
    let diff = a[key]
      .map((row, i) => (JSON.stringify(row) !== JSON.stringify(b[key][i]) ? i : -1))
      .filter((i) => i !== -1);
    console.log(key, b[key].length, 'entries. Changed indices', diff);
    if (diff.length || a[key].length !== b[key].length) process.exitCode = 1;
  }
  if (!b.passes.every((row) => row[1] > 0)) throw Error('Empty frame');
} catch (e) {
  console.error(
    e.stack
      .split('\n')
      .map((s) => s.slice(0, 160))
      .slice(-12)
      .join('\n'),
  );
  process.exit(1);
}
