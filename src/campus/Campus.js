export function setupCampus(state) {
  const { save, mesh } = state;
  state.off = save.off;
  state.turn = save.turn;
  state.scale = save.scale;
  state.part = save.part;
  state.buildingZ = save.buildingZ;
  state.seed = save.seed;
  state.roomID = save.roomID;

  const campus = mesh();
  Object.assign(state, { campus });
}
