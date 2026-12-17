import {random} from 'remotion';
// Aleatório determinístico: mesmo seed = mesmo quadro em todo render.
export const rnd = (seed: string | number) => random(String(seed));
export const rrange = (seed: string | number, min: number, max: number) => min + rnd(seed) * (max - min);
