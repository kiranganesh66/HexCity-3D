
export interface MarkerData {
  id: string;
  title: string;
  level: number;
  element: string;
  attack: number;
  defense: number;
  position: [number, number, number];
  sideIndex: number; // Which side (0-5) this marker primarily belongs to
}

export enum MapSide {
  SIDE_0 = 0,
  SIDE_1 = 1,
  SIDE_2 = 2,
  SIDE_3 = 3,
  SIDE_4 = 4,
  SIDE_5 = 5
}
