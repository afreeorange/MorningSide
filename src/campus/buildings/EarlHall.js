import { base } from '../../config/colors.ts';
import { glass } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import earlLetters from '../../assets/lettering/earl.json';
export function setupEarlHall(state) {
  const {
    PI,
    panel,
    unit,
    up,
    limestone,
    chalk,
    block,
    windowSash,
    frameAt,
    sides,
    deep,
    mould,
    copper,
    entrance,
    sin,
    T,
    cos,
    lathe,
    cyl,
    metal,
    brace,
    rod,
    oval,
    bulbs,
    tube,
    reveals,
    rooms,
    smoothQuad,
    color,
  } = state;
  // Earl Hall. The long axis runs west to east, with the portico facing Low.
  state.off = [-69.85, 2.185, -48.19];
  state.turn = PI / 2;
  {
    const red = 0x914d40,
      shade = 0x723f35,
      green = 0x91b9ab,
      lightStone = 0xe6dac7;
    // Chamfered main block with a projecting cornice and four brick piers.
    function drumPlate(y0, y1, r, b, c, m = 26) {
      let corners = [
        [b, r],
        [-b, r],
        [-r, b],
        [-r, -b],
        [-b, -r],
        [b, -r],
        [r, -b],
        [r, b],
      ];
      for (let j = 0; j < 8; j++) {
        const [x, z] = corners[j],
          [X, Z] = corners[(j + 1) % 8];
        panel([x, y0, z], [x, y1, z], [X, y1, Z], [X, y0, Z], c, unit([Z - z, 0, x - X]), m);
        panel([x, y1, z], [X, y1, Z], [0, y1, 0], null, c, up, m);
      }
    }
    drumPlate(0, 2.49, 8.05, 5.826, limestone, 2);
    drumPlate(2.41, 15.9, 7.93, 5.76, red, 48);
    for (const [y, h, e, c] of [
      [0.25, 0.222, 0.26, base],
      [2.28, 0.208, 0.292, limestone],
      [2.446, 0.12, 0.338, chalk],
      [12.023, 0.148, 0.181, limestone],
      [12.22, 0.254, 0.266, lightStone],
      [12.756, 0.846, 0.194, limestone],
      [13.22, 0.142, 0.271, chalk],
      [13.38, 0.215, 0.33, base],
      [15.493, 0.162, 0.173, limestone],
      [15.63, 0.137, 0.304, base],
      [15.831, 0.266, 0.437, lightStone],
      [16.049, 0.195, 0.588, limestone],
      [16.209, 0.149, 0.611, green],
    ]) {
      drumPlate(y - h / 2, y + h / 2, 7.93 + e, 5.76 + e * 0.415, c);
    }
    function tallBay(x, z, blind = false) {
      for (const y of [4.606, 9.784]) {
        if (blind) {
          block(x, y, z + 0.03, 1.675, 3.03, 0.12, shade, 48);
          block(x, y + 1.64, z + 0.087, 1.787, 0.272, 0.168, limestone);
          block(x, y - 1.62, z + 0.09, 1.8, 0.142, 0.192, base);
        } else windowSash(x, y, z, 1.439, 3.008, false, true);
      }
      block(x, 7.201, z + 0.07, 1.747, 0.816, 0.132, lightStone);
      block(x, 7.201, z + 0.152, 1.522, 0.623, 0.044, limestone);
    }
    for (let i = 0; i < 4; i++)
      frameAt(0, 0, (i * PI) / 2, () => {
        for (const k of sides) {
          block(5.352 * k, 7.34, 8.017, 0.786, 9.635, 0.231, red, 48);
          block(5.352 * k, 14.416, 8.017, 0.786, 2.033, 0.231, red, 48);
        }
        if (i % 2)
          for (let j = -1; j <= 1; j++) {
            tallBay(j * 3.27, 7.937);
            if (j) block(j * 1.665, 7.34, 7.997, 0.534, 9.635, 0.202, deep, 48);
          }
        frameAt(0, 0, PI / 4, () => {
          tallBay(0, 9.68, true);
          block(0, 4.27, 9.837, 0.853, 0.584, 0.096, glass, 3);
          for (let j = 0; j < 4; j++) block(0, 4.032 + j * 0.143, 9.902, 0.8, 0.052, 0.05, 0x767270);
        });
      });
    // Short western service wing.
    frameAt(0, -9.124, PI, () => {
      block(0, 1.18, 0, 11.13, 2.36, 3.82, limestone, 2);
      block(0, 7.31, 0, 10.91, 9.893, 3.77, deep, 48);
      mould(10.92, 3.76, 0, [
        [2.345, 0.201, 0.18, stone],
        [12.24, 0.42, 0.235, limestone],
        [12.875, 0.844, 0.173, stone],
        [13.41, 0.256, 0.377, chalk],
        [13.606, 0.155, 0.421, copper],
      ]);
      for (const x of [-3.475, 0, 3.475]) tallBay(x, 1.896);
      block(0, 13.667, 0, 10.938, 0.128, 3.857, green);
    });
    // Fluted Doric portico, recessed façade and returns.
    frameAt(0, 10.225, 0, () => {
      block(0, 1.177, 0, 11.386, 2.354, 6.316, base, 2);
      block(0, 7.457, 0, 11.07, 10.172, 6.172, red, 48);
      for (const s of sides) {
        frameAt(s * 5.542, 0, (s * PI) / 2, () => {
          for (const x of [-1.341, 1.341]) tallBay(x, 0);
          for (const x of [-2.766, 0, 2.766]) block(x, 7.361, 0.065, 0.604, 9.716, 0.205, red, 48);
        });
      }
      for (let x of [-3.423, 3.423]) tallBay(x, 3.102);
      windowSash(0, 9.793, 3.101, 1.562, 3.048, false, true);
      entrance(0, 2.431, 3.124, 1.821, 3.748, 0x393634);
      block(0, 6.274, 3.239, 2.402, 0.187, 0.319, base);
      block(0, 6.425, 3.269, 2.527, 0.126, 0.351, trim);
      block(0, 7.02, 3.158, 2.136, 0.937, 0.168, lightStone);
      for (const x of [-5.158, -1.71, 1.71, 5.158]) block(x, 7.483, 3.16, 0.617, 10.097, 0.233, red, 48);
      mould(11.206, 6.35, 0, [
        [2.335, 0.199, 0.119, lightStone],
        [12.363, 0.368, 0.22, limestone],
        [12.987, 0.881, 0.149, lightStone],
        [13.561, 0.291, 0.32, stone],
      ]);
    });
    const front = 16.44;
    block(0, 1.179, 14.999, 11.49, 2.382, 4.397, limestone, 2);
    block(0, 2.383, 14.96, 11.693, 0.162, 4.552, lightStone);
    for (const x of [-5.043, -1.681, 1.681, 5.043]) {
      // Each flute is modeled in the shaft profile, including the arris.
      const p = (i, y, r) => [x + r * sin((T * i) / 80), y, front + r * cos((T * i) / 80)];
      for (let j = 0; j < 80; j++) {
        const k = j % 4,
          l = (j + 1) % 4,
          d = [0, 0.032, 0.044, 0.032];
        panel(
          p(j, 2.455, 0.667 - d[k]),
          p(j + 1, 2.455, 0.667 - d[l]),
          p(j + 1, 12.041, 0.549 - d[l]),
          p(j, 12.041, 0.549 - d[k]),
          lightStone,
          null,
          26,
        );
      }
      lathe(
        x,
        0,
        front,
        [
          [11.981, 0.55],
          [12.01, 0.601],
          [12.072, 0.608],
          [12.088, 0.557],
          [12.19, 0.57],
          [12.222, 0.63],
          [12.299, 0.674],
          [12.401, 0.722],
        ],
        lightStone,
        40,
        26,
      );
      for (const y of [12.102, 12.179]) cyl(x, y, front, 0.59, 0.029, limestone, 32, 26);
      block(x, 12.496, front, 1.516, 0.208, 1.51, chalk);
    }
    frameAt(0, 12.614, 0, () => {
      mould(11.693, 9.248, 0, [
        [12.87, 0.587, 0, lightStone],
        [13.227, 0.144, 0.105, limestone],
        [13.741, 0.93, 0.022, 0xd5c3a8],
        [14.243, 0.125, 0.154, lightStone],
        [14.389, 0.177, 0.291, base],
        [14.574, 0.217, 0.406, chalk],
        [14.722, 0.092, 0.48, metal],
      ]);
      for (let i = -3; i <= 3; i++) {
        let x = i * 1.743;
        if (!i) continue;
        block(x, 13.733, 4.71, 0.389, 0.924, 0.139, limestone);
        for (let j = -1; j <= 1; j++) block(x + 0.131 * j, 13.731, 4.801, 0.065, 0.851, 0.058, lightStone);
        for (let j = -2; j <= 2; j++) cyl(x + j * 0.079, 13.145, 4.754, 0.027, 0.096, lightStone, 6, 26);
      }
      for (let j = -32; j <= 32; j++) block(j * 0.188, 14.297, 4.882, 0.11, 0.095, 0.163, lightStone);
    });
    // Carved lettering on the frieze, traced from the embedded Trajan Pro.
    const forms = earlLetters;
    for (const [i, g] of [0, 1, 2, 3, -1, 4, 1, 3, 3].entries()) {
      if (g < 0) continue;
      const arr = forms[g],
        x = (i - 4) * 0.349 - 0.162;
      const at = (u, v) => [x + u * 0.000475, 13.549 + v * 0.000534, 17.278];
      for (let j = 0; j < arr.length; j += 6) {
        let [a, b, l, r, R, L] = arr.slice(j, j + 6);
        panel(at(l, a), at(r, a), at(R, b), at(L, b), 0x857360, [0, 0, 1]);
      }
    }
    // Brick tympanum, raking cornice, copper roof and three palmettes.
    panel([-6.136, 14.726, 17.335], [6.136, 14.726, 17.335], [0, 17.286, 17.335], null, deep, [0, 0, 1], 48);
    for (const k of sides) {
      for (const [y, h, z, d, c] of [
        [14.561, 0.137, 17.476, 0.35, base],
        [14.767, 0.326, 17.521, 0.558, lightStone],
        [14.973, 0.091, 17.561, 0.648, chalk],
        [15.103, 0.145, 17.535, 0.701, limestone],
        [15.211, 0.066, 17.552, 0.713, copper],
      ])
        brace(k * 6.354, y, 0, y + 2.614, z, h, d, c);
      panel(
        [k * 6.375, 15.252, 17.836],
        [0, 17.873, 17.836],
        [0, 17.873, 7.37],
        [k * 6.375, 15.252, 7.37],
        green,
        [k * 0.38, 0.925, 0],
      );
      for (let j = 1; j < 15; j++)
        rod([k * 6.375, 15.265, 7.382 + j * 0.69], [0, 17.902, 7.382 + j * 0.69], 0.024, 0x70938a, 5);
    }
    for (const k of [-1, 0, 1]) {
      const y = k ? 15.289 : 17.875,
        x = k * 6.08,
        r = k ? 0.69 : 1;
      block(x, y, 17.487, 0.784 * r, 0.148, 0.492, limestone);
      for (let j = -3; j <= 3; j++) {
        const a = j * 0.399;
        rod([x, y, 17.463], [x + 0.4 * r * sin(a), y + 0.683 * r * cos(a), 17.463], 0.066 * r, lightStone);
      }
      oval(x, y + 0.139, 17.577, 0.184, 0.194, 0.095, stone, 9, 26);
    }
    // Stairway toward the west walk, cheek walls, bronze handrails and lamps.
    const last = 23.614;
    for (let j = 0; j < 16; j++) {
      const y = (2.45 * (j + 1)) / 16,
        z = last - 0.4 * j;
      block(0, y / 2, z - 0.202, 10.228, y, 0.408, 0xc5baac, 1);
      block(0, y - 0.023, z - 0.012, 10.23, 0.048, 0.053, lightStone);
    }
    for (let k of sides) {
      for (let j = 0; j < 3; j++) {
        const y = 2.47 - j * 0.751;
        block(k * 5.438, y * 0.5, 18.183 + j * 1.961, 0.768, y, 2, limestone, 2);
        block(k * 5.438, y + 0.066, 18.183 + j * 1.961, 0.904, 0.136, 2.032, lightStone);
      }
      let x = k * 5.422;
      lathe(
        x,
        2.518,
        17.843,
        [
          [0, 0.333],
          [0.127, 0.355],
          [0.174, 0.26],
          [0.299, 0.22],
          [0.391, 0.26],
          [0.46, 0.176],
          [1.515, 0.132],
          [1.568, 0.217],
          [1.632, 0.172],
          [1.741, 0.183],
        ],
        0x343e3b,
        12,
        26,
      );
      for (let j = 0; j < 5; j++) {
        const a = (T * j) / 4,
          X = x + (j < 4 ? 0.262 * sin(a) : 0),
          Z = 17.843 + (j < 4 ? 0.262 * cos(a) : 0),
          Y = 4.463 + (j === 4 ? 0.29 : 0);
        rod([x, 4.019, 17.843], [X, Y - 0.124, Z], 0.042);
        oval(X, Y, Z, 0.159, 0.176, 0.159, 0xfff0d1, 10, 13);
      }
      bulbs.push([x, 4.49, 17.843]);
      x = k * 1.724;
      for (let j = 0; j < 5; j++)
        rod([x, 2.413 - 0.606 * j, 17.441 + j * 1.582], [x, 3.38 - 0.606 * j, 17.441 + j * 1.582], 0.027);
      rod([x, 3.45, 17.246], [x, 0.871, 23.981], 0.034);
      block(k * 5.89, 0.039, 21.13, 0.54, 0.073, 7.938, lightStone);
    }
    // Stone apron between the stair and the west walk.
    block(0, 0.039, 24.619, 11.72, 0.114, 2.028, lightStone, 1);
    block(0, 0.041, 29.623, 3.44, 0.109, 8.078, limestone, 1);
    for (const s of sides) {
      block(5.345 * s, 0.04, 24.163, 1.03, 0.148, 2.925, limestone, 1);
      block(6.578 * s, 0.107, 21.36, 1.61, 0.224, 7.816, 0x5c8038, 8);
      for (let i = 0; i < 13; i++) {
        const x = s * (6.343 + 0.18 * sin(i * 39)),
          z = 17.941 + i * 0.531;
        oval(x, 0.442, z, 0.632, 0.525 + 0.128 * cos(4 * i), 0.568, i % 2 ? 0x415e2b : 0x536c37, 8, 33, 4);
      }
      block(4.253 * s, 0.267, 25.91, 4.19, 0.499, 0.512, 0x415c30, 33);
      for (let i = 0; i < 10; i++)
        oval(s * (2.42 + i * 0.419), 0.545, 25.905, 0.321, 0.254, 0.287, 0x506a34, 7, 33, 4);
    }
    // Stone garden lantern to the right of the stairs.
    frameAt(7.63, 19.337, 0, () => {
      block(0, 0.141, 0, 0.77, 0.298, 0.77, base, 2);
      lathe(
        0,
        0.27,
        0,
        [
          [0, 0.345],
          [0.203, 0.256],
          [0.244, 0.192],
          [0.96, 0.166],
          [1.078, 0.233],
          [1.179, 0.421],
        ],
        limestone,
        10,
        26,
      );
      block(0, 1.64, 0, 0.499, 0.506, 0.503, 0x433f36);
      for (const k of sides)
        for (const s of sides) block(k * 0.225, 1.669, s * 0.225, 0.104, 0.536, 0.104, stone);
      lathe(
        0,
        1.89,
        0,
        [
          [0, 0.479],
          [0.065, 0.633],
          [0.204, 0.545],
          [0.337, 0.281],
          [0.393, 0.187],
          [0.443, 0.148],
        ],
        stone,
        8,
        26,
      );
      oval(0, 2.462, 0, 0.126, 0.174, 0.126, lightStone, 10, 26);
    });

    // Brick drum with alternating oculi and carved roundels.
    cyl(0, 17.446, 0, 7.194, 2.643, red, 72, 48);
    for (const [y, r, h, c] of [
      [16.391, 7.422, 0.283, stone],
      [16.602, 7.296, 0.145, lightStone],
      [18.656, 7.348, 0.142, lightStone],
      [18.828, 7.518, 0.221, limestone],
      [19.024, 7.621, 0.207, chalk],
      [19.224, 7.702, 0.209, green],
      [19.375, 7.528, 0.101, 0x4f746b],
    ])
      cyl(0, y, 0, r, h, c, 72, 26);
    for (let i = 0; i < 20; i++) {
      frameAt(0, 0, (T * i) / 20, () => {
        const y = 17.64;
        function medallion(r, z, d, c) {
          tube([0, y, z], [0, y, z + d], r, r, c, 32, 26);
        }
        medallion(0.718, 7.138, 0.127, limestone);
        medallion(0.657, 7.267, 0.089, lightStone);
        medallion(0.527, 7.361, 0.025, i % 2 ? 0xcdbba6 : reveals);
        if (i % 2) medallion(0.479, 7.399, 0.04, lightStone);
        else {
          state.part = -1.754;
          tube([0, y, 7.39], [0, y, 7.418], 0.454, 0.454, 0x303d4a, 32, 3);
          state.part = 0;
          rooms.push([
            state.off[0] + 7.587 * sin(state.turn),
            state.off[1] + y,
            state.off[2] + 7.587 * cos(state.turn),
            sin(state.turn),
            cos(state.turn),
            0.82,
            0.82,
            0.754,
          ]);
        }
      });
      frameAt(0, 0, (T * (i + 0.5)) / 20, () => {
        block(0, 17.625, 7.189, 0.185, 2.008, 0.127, red, 48);
        block(0, 18.555, 7.265, 0.355, 0.106, 0.185, lightStone);
      });
    }
    // Low copper dome with radial standing seams and a louvered lantern.
    const arc = (a, b, r = 0) => [
      (7.411 + r) * cos(b) * sin(a),
      19.374 + (3.157 + r) * sin(b),
      (7.411 + r) * cos(b) * cos(a),
    ];
    const normal = (a, b) => unit([cos(b) * sin(a), 2.347 * sin(b), cos(b) * cos(a)]);
    for (let i = 0; i < 72; i++)
      for (let j = 0; j < 16; j++) {
        let a = (i * T) / 72,
          b = ((i + 1) * T) / 72,
          u = (j * 1.435) / 16,
          v = ((j + 1) * 1.435) / 16;
        smoothQuad(
          arc(a, u),
          arc(b, u),
          arc(b, v),
          arc(a, v),
          normal(a, u),
          normal(b, u),
          normal(b, v),
          normal(a, v),
          color(0xa4c8ba, 0.995 + 0.021 * cos(i * 3)),
          26,
        );
        if (i % 3 === 0) rod(arc(a, u, 0.019), arc(a, v, 0.019), 0.029, 0x80a99a, 5);
      }
    for (const [y, r, h, c] of [
      [22.481, 1.262, 0.224, copper],
      [22.682, 1.162, 0.217, green],
      [23.428, 1.002, 1.558, 0x3b5051],
      [24.236, 1.162, 0.176, copper],
      [24.389, 1.309, 0.148, 0xa7c9b7],
      [24.54, 1.198, 0.194, green],
    ])
      cyl(0, y, 0, r, h, c, 32, 26);
    for (let j = 0; j < 9; j++) cyl(0, 22.824 + j * 0.151, 0, 1.036, 0.055, 0x5e7774, 28, 26);
    for (let j = 0; j < 10; j++)
      frameAt(0, 0, (j * T) / 10, () => {
        block(0, 23.444, 1.003, 0.207, 1.553, 0.19, 0xa8caba);
        for (const y of [22.789, 24.084]) block(0, y, 1.035, 0.31, 0.111, 0.266, green);
      });
    lathe(
      0,
      0,
      0,
      [
        [24.63, 1.159],
        [24.729, 1.161],
        [24.897, 1.016],
        [25.134, 0.756],
        [25.308, 0.388],
        [25.502, 0.202],
        [25.74, 0.138],
      ],
      0x9ac4b2,
      32,
      26,
    );
    oval(0, 25.862, 0, 0.246, 0.256, 0.246, green, 14, 26);
  }
}
