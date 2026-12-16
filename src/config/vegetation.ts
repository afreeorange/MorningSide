// Species 0 and 1 are broadleaf variations. Species 2 has spring blossoms.
export type Tree = {
  x: number;
  y: number;
  z: number;
  height: number;
  radius: number;
  species: 0 | 1 | 2;
  enabled: boolean;
};
export const trees: Tree[] = [
  { x: -20.35, y: 2.235, z: -26.3, height: 12.45, radius: 5.19, species: 0, enabled: true },
  { x: -28.99, y: 2.235, z: -22.62, height: 15.28, radius: 6.37, species: 1, enabled: true },
  { x: -31, y: 2.235, z: -34.78, height: 11.62, radius: 4.27, species: 0, enabled: true },
  { x: 21.27, y: 2.235, z: -25.43, height: 13.76, radius: 5.38, species: 1, enabled: true },
  { x: 29.11, y: 2.235, z: -21.42, height: 12.6, radius: 5.34, species: 0, enabled: true },
  { x: 29.76, y: 2.235, z: -33.13, height: 14.29, radius: 5.11, species: 0, enabled: true },
  { x: -38.93, y: 2.235, z: -28.53, height: 10.9, radius: 4.41, species: 0, enabled: true },
  { x: 39.31, y: 2.235, z: -31.83, height: 11.15, radius: 4.84, species: 1, enabled: true },
  { x: -28.48, y: 2.46, z: -3.29, height: 13.63, radius: 5.78, species: 0, enabled: true },
  { x: -36.406, y: 2.46, z: 0.544, height: 11.92, radius: 5.32, species: 1, enabled: true },
  { x: 28.42, y: 2.46, z: 0.03, height: 12.48, radius: 5.37, species: 0, enabled: true },
  { x: 36.76, y: 2.46, z: -4.66, height: 14.46, radius: 5.75, species: 1, enabled: true },
  { x: -40.19, y: -3.731, z: 34.98, height: 11.2, radius: 4.49, species: 1, enabled: true },
  { x: 41.35, y: -3.731, z: 34.2, height: 13.25, radius: 5.12, species: 0, enabled: true },
  { x: -41.64, y: -3.731, z: 60.57, height: 11.32, radius: 4.92, species: 0, enabled: true },
  { x: 43.73, y: -3.731, z: 62.77, height: 10.79, radius: 4.42, species: 1, enabled: true },
  { x: -45.14, y: -3.731, z: 82.45, height: 14.34, radius: 5.5, species: 1, enabled: true },
  { x: 41.1, y: -3.731, z: 85.78, height: 13.5, radius: 5.67, species: 0, enabled: true },
  { x: -29.46, y: -3.731, z: 99.12, height: 8.4, radius: 3.19, species: 0, enabled: true },
  { x: 28.6, y: -3.731, z: 98.66, height: 9.53, radius: 3.72, species: 1, enabled: true },
  { x: -13.56, y: -3.731, z: 98.78, height: 5.09, radius: 2.96, species: 2, enabled: true },
  { x: 13.23, y: -3.731, z: 98.38, height: 5.43, radius: 3.16, species: 2, enabled: true },
];
