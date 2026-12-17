// The automatic schedule has priority until you switch it off in Settings.
export const population = {
  defaultCount: 100,
  automatic: true,
  walking: { throughSpeed: 1.21, crossMin: 1.17, crossMax: 1.46 },
  talking: {
    enabled: true,
    probability: 1,
    minSeconds: 3.05,
    maxSeconds: 3.97,
    cooldownSeconds: 12,
    gesture: 1,
    nod: 1,
  },
  outfit: { hoodieChance: 0.39, hatChance: 0.24 },
  hourly: [
    [0, 13],
    [3, 4],
    [5, 7],
    [6, 19],
    [7, 44],
    [8.7, 105],
    [10, 76],
    [12.5, 130],
    [14.4, 99],
    [16.6, 106],
    [18.4, 83],
    [20, 54],
    [22, 30],
    [24, 13],
  ],
};
export const wardrobe = {
  coat: [
    0x253454, 0x404b58, 0xc67636, 0xb12e34, 0x447994, 0x91b8d2, 0xf6dfb9, 0x275054, 0xb89e87, 0x477267,
    0x261f35, 0xdba42b, 0x803048, 0x243858, 0xf1ebdb,
  ],
  pants: [0x27334b, 0x3f536e, 0x25222e, 0x556c80, 0x473735, 0x233746, 0x998571],
  shoe: [0x23242e, 0xf4ecda, 0x603d2c, 0xf3e7dc],
  skin: [0xd39470, 0xe2ad87, 0x824b30, 0xffce9f, 0x603528, 0xc3865d, 0xa4694d],
  hair: [0x291b1c, 0x4d3025, 0x17161a, 0x20191a, 0x95461f, 0xc99758, 0x3b281e],
  accent: [0xee7765, 0xe7ac4e, 0xb8d4ed, 0x80bba6, 0xf8e7cc, 0xc796cb, 0xce5763],
};
