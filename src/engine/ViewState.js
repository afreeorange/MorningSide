export function setupViewState(state) {
  let camera = 0,
    reverse = false,
    yaw = 0,
    tilt = 0,
    zoom = 1,
    playing = true,
    elapsed = 0,
    last = 0,
    dirty = true;
  Object.defineProperties(state, {
    camera: {
      get: () => camera,
      set: (value) => {
        camera = value;
      },
    },
    reverse: {
      get: () => reverse,
      set: (value) => {
        reverse = value;
      },
    },
    yaw: {
      get: () => yaw,
      set: (value) => {
        yaw = value;
      },
    },
    tilt: {
      get: () => tilt,
      set: (value) => {
        tilt = value;
      },
    },
    zoom: {
      get: () => zoom,
      set: (value) => {
        zoom = value;
      },
    },
    playing: {
      get: () => playing,
      set: (value) => {
        playing = value;
      },
    },
    elapsed: {
      get: () => elapsed,
      set: (value) => {
        elapsed = value;
      },
    },
    last: {
      get: () => last,
      set: (value) => {
        last = value;
      },
    },
    dirty: {
      get: () => dirty,
      set: (value) => {
        dirty = value;
      },
    },
  });
}
