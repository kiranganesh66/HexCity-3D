
import { MarkerData } from './types';

export const MARKERS: MarkerData[] = [
  { id: '1', title: 'Aegis Tower', level: 45, element: 'Steel', attack: 1200, defense: 3400, position: [8, 2, 0], sideIndex: 0 },
  { id: '2', title: 'Inferno Forge', level: 32, element: 'Fire', attack: 2800, defense: 800, position: [4, 1, 7], sideIndex: 1 },
  { id: '3', title: 'Tidal Station', level: 28, element: 'Water', attack: 1500, defense: 1500, position: [-4, 1, 7], sideIndex: 2 },
  { id: '4', title: 'Gale Observatory', level: 50, element: 'Wind', attack: 2100, defense: 1200, position: [-8, 3, 0], sideIndex: 3 },
  { id: '5', title: 'Gaia Garden', level: 15, element: 'Earth', attack: 900, defense: 2200, position: [-4, 1, -7], sideIndex: 4 },
  { id: '6', title: 'Volt Core', level: 60, element: 'Electric', attack: 3500, defense: 500, position: [4, 2, -7], sideIndex: 5 },
];

export const ROTATION_STEP = (Math.PI * 2) / 6;
