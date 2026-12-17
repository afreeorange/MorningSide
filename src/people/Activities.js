export function setupActivities(state) {
  const {
    performers,
    pose,
    ground,
    abs,
    sin,
    cartMesh,
    blanket,
    smoothRange,
    PI,
    clamp,
    hiddenSeats,
    people,
    crowd,
    cuts,
  } = state;
  let dogX = -11,
    dogSign = 1,
    dogPace = 0,
    dogSniff = 0,
    tourX = -20,
    tourSign = 1;
  const activeSlots = [];
  function actors(t) {
    const a = state.dayState,
      n = a.current,
      preview = state.camera >= 17 && state.camera <= 20;
    let left = n;
    activeSlots.length = 0;
    for (let i = 0; i < performers.length; i++) pose[8 * (201 + i) + 4] = 0;
    function place(i, x, z, heading, gait = 0, walk = 0, wave = 0, y = ground(z)) {
      const p = performers[i],
        id = i + 201;
      let s = p.s,
        h = y + 0.012 + walk * (p.act === 4 ? 0.141 : 0.046) * abs(sin(gait));
      if (p.sit) h = y - 0.683 * s;
      pose.set([x, h, z, heading, s, gait + p.phase, walk, 0], 8 * id);
      pose.set([0, 0, 0.023 * sin(t * 2.21 + i), 0, p.act, 0, wave, 0], 8 * (id + 256));
      activeSlots.push(id);
      left--;
    }
    const showCafe = (a.cart || state.camera === 17) && n >= 1;
    const outing = (a.picnic || state.camera === 18) && n >= 3;
    cartMesh.count = 0;
    blanket.count = 0;
    // Selected views preview a group even outside its usual hours.
    const scenes = [
      [
        17,
        () => {
          if (!showCafe || left < 1) return;
          cartMesh.count = cartTotal;
          place(0, 18.25, 26.105, 0, 0, 0, 0.28 + 0.17 * sin(t * 1.37));
          const shift = 0.23 * smoothRange(sin(t * 0.73), -0.8, 0.8);
          const line = state.camera === 17 || a.h < 10 || (a.h >= 12 && a.h < 14) ? 3 : a.h > 16 ? 1 : 2;
          for (let j = 0; j < line && left; j++)
            place(j + 1, 18.33 + j * 1.14 + shift, 28.14 + j * 0.17, PI + 0.274 + j * 0.31, 0, 0, 0, -3.761);
        },
      ],
      [
        19,
        () => {
          if (!left || !state.pref.fauna || (a.h < 5 && state.camera !== 19)) return;
          const half = 10.8,
            u = state.wrap(t + 2.41, half * 2),
            phase = u % half;
          dogSign = u < half ? 1 : -1;
          const walkT = clamp(phase - 0.5, 0, 6.4),
            turn = smoothRange(phase, 9.93, 10.78);
          dogPace = phase > 0.5 && phase < 6.9 ? 1 : 0;
          dogSniff = smoothRange(phase, 6.86, 7.58) * (1 - smoothRange(phase, 9.09, 9.86));
          dogX = -10.31 + dogSign * (walkT - 3.2) * 0.771;
          place(9, dogX, 16.25, dogSign * PI * (0.5 - turn), walkT * 3.6, dogPace);
        },
      ],
      [
        20,
        () => {
          if (left < 5 || !(a.tour || state.camera === 20)) return;
          const q = state.wrap(t + 11, 60),
            u = q % 30;
          tourSign = q < 30 ? 1 : -1;
          const leg = clamp(u - 1, 0, 19),
            go = leg > 0 && leg < 19 ? 1 : 0,
            stop = smoothRange(u, 20, 21) * (1 - smoothRange(u, 29, 30));
          tourX = -22.1 + tourSign * (leg - 9.5) * 0.813;
          const facing = tourSign * PI * (0.5 - smoothRange(u, 20, 21));
          place(
            4,
            tourX + 1.84 * tourSign * (1 - 2 * smoothRange(u, 24, 29)),
            29.62 - 0.78 * sin(PI * smoothRange(u, 24, 29)),
            facing,
            leg * 3.6 + 0.37 * t,
            go || (u > 24 && u < 29) ? 1 : 0,
            stop * 0.88,
          );
          for (let i = 0; i < 4; i++) {
            const z = 29.53 + (i % 2 ? 0.501 : -0.501),
              x = tourX + (i < 2 ? 0.55 : -0.55);
            place(5 + i, x, z, tourSign * PI * 0.5 * (1 - 2 * smoothRange(u, 25, 28)), leg * 3.35, go);
          }
        },
      ],
      [
        18,
        () => {
          if (!outing || left < 3) return;
          blanket.count = blanketTotal;
          place(14, 14.86, 64.12, 1.76, 0, 0, 0, -3.637);
          place(15, 17.22, 63.94, -1.45, 0, 0, 0, -3.637);
          place(16, 16.16, 65.04, PI + 0.33, 0, 0, 0, -3.637);
        },
      ],
      [
        0,
        () => {
          if (left >= 2 && a.h >= 7 && a.h < 21) {
            const wave = state.wrap(t, 13);
            for (let i = 0; i < 2; i++) {
              const r = wave - 0.8 * i;
              place(
                12 + i,
                -13.46 + 4.88 * i,
                10.951,
                i ? -1.43 : 1.41,
                0,
                0,
                smoothRange(r, 0.28, 1) * (1 - smoothRange(r, 4.05, 4.79)),
              );
            }
          }
        },
      ],
      [
        1,
        () => {
          if (left && a.h > 7 && a.h < 19 && !a.off && !a.weekend) {
            const u = state.wrap(t * (a.rush ? 3.48 : 2.74) + 3, 163);
            place(11, u - 81.5, 32.54, PI / 2, u * 3.25, 1);
          }
        },
      ],
      [
        2,
        () => {
          if (left && state.pref.fauna && a.h >= 5 && a.h < 22) {
            const u = state.wrap(t + 5, 79),
              d = u < 39.5 ? 1 : -1,
              k = u % 39.5;
            const p = clamp(k - 1, 0, 35);
            place(
              10,
              -67 + d * (p - 17.5),
              40,
              d * PI * (0.5 - smoothRange(k, 38, 39.5)),
              p * 4,
              p > 0 && p < 35 ? 1 : 0,
            );
          }
        },
      ],
    ];
    if (preview) scenes.sort((A, B) => Number(B[0] === state.camera) - Number(A[0] === state.camera));
    for (const item of scenes) item[1]();
    // Fill the remaining headcount with commuters before assigning outdoor seats in bad weather.
    hiddenSeats.clear();
    state.headcount = 0;
    while (left && state.headcount < people.length) {
      const p = people[state.headcount++];
      if (
        !p.route &&
        (a.late ||
          state.conditions.rain ||
          state.conditions.snow ||
          (p.act >= 7 && p.act <= 8 && (state.season === 3 || a.h < 9 || a.h > 19))) &&
        state.camera !== 15 &&
        state.camera !== 16 &&
        people.length - state.headcount >= left
      ) {
        hiddenSeats.add(state.headcount);
      } else left--;
    }
    crowd.count = cuts[state.headcount];
    state.update(t);
    for (let id = 1; id <= state.headcount; id++) {
      if (hiddenSeats.has(id)) pose[id * 8 + 4] = 0;
      else activeSlots.push(id);
    }
  }
  const cartTotal = cartMesh.count,
    blanketTotal = blanket.count;

  Object.assign(state, { activeSlots, actors });
  Object.defineProperties(state, {
    dogX: {
      get: () => dogX,
      set: (value) => {
        dogX = value;
      },
    },
    dogPace: {
      get: () => dogPace,
      set: (value) => {
        dogPace = value;
      },
    },
    dogSniff: {
      get: () => dogSniff,
      set: (value) => {
        dogSniff = value;
      },
    },
    tourX: {
      get: () => tourX,
      set: (value) => {
        tourX = value;
      },
    },
  });
}
