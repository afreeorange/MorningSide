import { PI, T, cos, sin, abs, max, min, add, sub, mul, cross, unit, up, color } from '../engine/math.js';
import { base } from '../config/colors.ts';
export function createGeometry(gl) {
  // Vertices store world position, normal, pigment, surface and optional joint ID.
  let data = new Float32Array(11 * 3 * 120000),
    idx = 0,
    part = 0,
    off = [0, 0, 0],
    scale = 1,
    turn = 0;
  function point(p, n, c, m) {
    if (idx + 11 > data.length) {
      let a = new Float32Array(data.length * 2);
      a.set(data);
      data = a;
    }
    const k = cos(turn),
      s = sin(turn);
    data[idx++] = off[0] + scale * (k * p[0] + s * p[2]);
    data[idx++] = off[1] + scale * p[1];
    data[idx++] = off[2] + scale * (k * p[2] - s * p[0]);
    data[idx++] = k * n[0] + s * n[2];
    data[idx++] = n[1];
    data[idx++] = k * n[2] - s * n[0];
    data[idx++] = c[0];
    data[idx++] = c[1];
    data[idx++] = c[2];
    data[idx++] = m;
    data[idx++] = part;
  }
  function face(a, b, d, e, c, m = 0, n) {
    n = n || unit(cross(sub(b, a), sub(d, a)));
    c = color(c);
    point(a, n, c, m);
    point(b, n, c, m);
    point(d, n, c, m);
    if (e) {
      point(d, n, c, m);
      point(e, n, c, m);
      point(a, n, c, m);
    }
  }
  const rooms = [];
  let roomID = 0;
  function box(x, y, z, w, h, d, c, m = 0) {
    const savedPart = part;
    if (m === 3) {
      const a = cos(turn),
        b = sin(turn),
        X = off[0] + scale * (a * x + b * z),
        Y = off[1] + scale * y,
        Z = off[2] + scale * (a * z - b * x);
      let u = sin(++roomID * 86.713) * 43758.5453;
      u -= Math.floor(u);
      if (abs(X) < 31 && (Z < 0 || Z > 102)) u = 0.26 + 0.74 * u;
      if (Z > 102 && abs(X) < 29 && h > 8) u = 0.63 + 0.36 * u;
      if (abs(X) < 16 && Z < 0) u = 0.5 + 0.5 * u;
      if (Z < 0 && abs(X) < 3) u = 0.92;
      part = -(1 + u);
      const side = d > w;
      let nx = side ? -Math.sign(X) : b,
        nz = side ? 0 : a;
      const depth = (scale * (side ? w : d)) / 2 + 0.31;
      rooms.push([X + nx * depth, Y, Z + nz * depth, nx, nz, scale * (side ? d : w), scale * h, u]);
    }
    if (!part && (m === 2 || (m === 0 && (w > 2 || off[1] === 2))) && min(w, h, d) > 0.088 && max(w, d) < 85)
      return cushion(x, y, z, w, h, d, c, m, min(0.15, 0.35 * min(w, h, d)));
    let l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2,
      f = z + d / 2,
      g = z - d / 2;
    let A = [l, b, f],
      B = [r, b, f],
      C = [r, t, f],
      D = [l, t, f],
      E = [l, b, g],
      F = [r, b, g],
      G = [r, t, g],
      H = [l, t, g];
    face(A, B, C, D, c, m);
    face(F, E, H, G, c, m);
    face(B, F, G, C, c, m);
    face(E, A, D, H, c, m);
    face(D, C, G, H, c, m);
    face(E, F, B, A, c, m);
    part = savedPart;
  }
  function tube(a, b, r, s, c, n = 8, m = 0, cap = true) {
    let lastNormal,
      col = color(c),
      axis = unit(sub(b, a)),
      U = unit(cross(abs(axis[1]) < 0.95 ? up : [0, 0, 1], axis)),
      V = cross(axis, U),
      p,
      q;
    for (let i = 0; i <= n; i++) {
      let ang = (T * i) / n,
        v = add(mul(U, cos(ang)), mul(V, sin(ang))),
        A = add(a, mul(v, r)),
        B = add(b, mul(v, s));
      if (i) {
        if ((n > 10 || m === 18) && m !== 2) smoothQuad(p, A, B, q, lastNormal, v, v, lastNormal, col, m);
        else face(p, A, B, q, c, m);
        if (cap) {
          face(a, A, p, null, c, m);
          face(b, q, B, null, c, m);
        }
      }
      p = A;
      q = B;
      lastNormal = v;
    }
  }
  function cyl(x, y, z, r, h, c, n = 16, m = 0, top = r) {
    tube([x, y - h / 2, z], [x, y + h / 2, z], r, top, c, n, m);
  }
  function lathe(x, y, z, rows, c, n = 16, m = 0, pleat = 0) {
    let prev;
    for (let [h, rx, rz = rx, dz = 0, dx = 0] of rows) {
      let row = [];
      for (let i = 0; i <= n; i++) {
        let a = (i * T) / n,
          fl = 1 + pleat * (sin(a * 13 + h * 1.2) + 0.4 * cos(a * 21 + h * 3)),
          p = [x + dx + sin(a) * rx * fl, y + h, z + dz + cos(a) * rz * fl];
        row.push(p);
        if (prev && i) face(prev[i - 1], prev[i], p, row[i - 1], c, m);
      }
      prev = row;
    }
  }
  function smoothQuad(a, b, c, d, na, nb, nc, nd, col, m) {
    point(a, na, col, m);
    point(b, nb, col, m);
    point(c, nc, col, m);
    point(c, nc, col, m);
    point(d, nd, col, m);
    point(a, na, col, m);
  }
  const rings = new Map();
  function oval(x, y, z, w, h, d, c, n = 9, m = 0, k = 5) {
    const key = n * 100 + k;
    let ring = rings.get(key);
    if (!ring) {
      ring = [];
      for (let j = 0; j <= k; j++) {
        let a = PI * (j / k - 0.5),
          q = cos(a);
        for (let i = 0; i <= n; i++) ring.push([sin((T * i) / n) * q, sin(a), cos((T * i) / n) * q]);
      }
      rings.set(key, ring);
    }
    c = color(c);
    const verts = [],
      normals = [];
    for (let i = 0; i < ring.length; i++) {
      let [a, b, f] = ring[i];
      verts.push([x + w * a, y + h * b, z + d * f]);
      normals.push(unit([a / w, b / h, f / d]));
      if (i > n && i % (n + 1)) {
        let p = i - n - 2,
          q = p + 1;
        smoothQuad(
          verts[p],
          verts[q],
          verts[i],
          verts[i - 1],
          normals[p],
          normals[q],
          normals[i],
          normals[i - 1],
          c,
          m,
        );
      }
    }
  }
  // A box with filleted edges, used for the base, stonework and furniture.
  function cushion(x, y, z, w, h, d, c, m, r) {
    const b = [w / 2, h / 2, d / 2],
      center = [x, y, z],
      col = color(c);
    for (let i = 0; i < 3; i++)
      for (let sign of [-1, 1]) {
        let j = (i + 1) % 3,
          k = (i + 2) % 3;
        let pts = [],
          ns = [];
        for (let a of [-1, -0.5, 0.5, 1])
          for (let v of [-1, -0.5, 0.5, 1]) {
            let n = [0, 0, 0],
              p = [0, 0, 0];
            n[i] = sign;
            n[j] = abs(a) === 1 ? a : 0;
            n[k] = abs(v) === 1 ? v : 0;
            n = unit(n);
            p[i] = (b[i] - r) * sign;
            p[j] = (b[j] - r) * Math.sign(a);
            p[k] = (b[k] - r) * Math.sign(v);
            pts.push(add(center, add(p, mul(n, r))));
            ns.push(n);
          }
        for (let t = 0; t < 12; t++)
          if (t % 4 < 3)
            smoothQuad(
              pts[t],
              pts[t + 1],
              pts[t + 5],
              pts[t + 4],
              ns[t],
              ns[t + 1],
              ns[t + 5],
              ns[t + 4],
              col,
              m,
            );
      }
  }
  // Share vertices locally. The index sequence stays in person order so the
  // slider can draw a prefix of the crowd without rebuilding a mesh.
  function mesh() {
    const words = new Int32Array(data.buffer),
      slots = new Uint32Array(65536),
      indices = new Uint32Array(idx / 11);
    let end = 0;
    for (let at = 0, i = 0; at < idx; at += 11, i++) {
      const hash =
        Math.imul(words[at], 73856093) ^
        Math.imul(words[at + 1], 19349663) ^
        Math.imul(words[at + 2], 83492791) ^
        words[at + 3];
      const slot = (hash ^ (hash >>> 16)) & 65535;
      let prev = slots[slot] - 1,
        k = 0;
      if (prev >= 0) while (k < 11 && words[prev + k] === words[at + k]) k++;
      if (k !== 11) {
        prev = end;
        if (end !== at) for (let j = 0; j < 11; j++) words[end + j] = words[at + j];
        slots[slot] = end + 1;
        end += 11;
      }
      indices[i] = prev / 11;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(34962, gl.createBuffer());
    gl.bufferData(34962, data.subarray(0, end), 35044);
    gl.bindBuffer(34963, gl.createBuffer());
    gl.bufferData(34963, indices, 35044);
    [3, 3, 3, 1, 1].forEach((n, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, 5126, false, 44, [0, 12, 24, 36, 40][i]);
    });
    let count = idx / 11;
    idx = 0;
    return { vao, count };
  }
  function draw(o) {
    if (!o.count) return;
    gl.bindVertexArray(o.vao);
    gl.drawElements(4, o.count, 5125, 0);
  }
  function bead(x, y, z, w, h, d, c, m = 0) {
    // Small flat mouldings don't need rounded corners.
    box(x, y, z, w, h, d, c, m === 0 ? 26 : m);
  }
  function torus(x, y, z, r, q, c, n = 28, m = 26) {
    for (let i = 0; i < n; i++) {
      const at = (j) => [x + r * sin((T * j) / n), y, z + r * cos((T * j) / n)];
      tube(at(i), at(i + 1), q, q, c, 6, m, false);
    }
  }
  return {
    point,
    face,
    box,
    tube,
    cyl,
    lathe,
    smoothQuad,
    oval,
    cushion,
    mesh,
    draw,
    rooms,
    bead,
    torus,
    bulbs: [],
    flowerbeds: [],
    crowns: [],
    frosted: [],
    get idx() {
      return idx;
    },
    release() {
      data = null;
    },
    get turn() {
      return turn;
    },
    set turn(v) {
      turn = v;
    },
    get off() {
      return off;
    },
    set off(v) {
      off = v;
    },
    get scale() {
      return scale;
    },
    set scale(v) {
      scale = v;
    },
    get part() {
      return part;
    },
    set part(v) {
      part = v;
    },
  };
}
