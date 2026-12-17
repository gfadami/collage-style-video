import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {STEP} from '../theme';
import {rrange} from './random';

// Quadro quantizado: tudo que se move usa isto (efeito stop-motion "em 2s").
export const useSteppedFrame = (step = STEP) => {
  const f = useCurrentFrame();
  return Math.floor(f / step) * step;
};

// "Boil": micro tremor por pose, como papel recolocado à mão.
export const boil = (seed: string, frame: number, amp = 1.2, rot = 0.35, step = 4) => {
  const k = Math.floor(frame / step);
  return {
    x: rrange(`${seed}x${k}`, -amp, amp),
    y: rrange(`${seed}y${k}`, -amp, amp),
    r: rrange(`${seed}r${k}`, -rot, rot),
  };
};

// Entrada "snap": cai de cima, passa um pouco do ponto e assenta. ~6 quadros.
export const snapIn = (frame: number, start: number, dur = 6) => {
  const t = frame - start;
  if (t < 0) return {visible: false, scale: 1.25, y: -40, rot: 0};
  const scale = interpolate(t, [0, dur * 0.5, dur], [1.25, 0.96, 1], {extrapolateRight: 'clamp'});
  const y = interpolate(t, [0, dur * 0.5, dur], [-40, 6, 0], {extrapolateRight: 'clamp'});
  return {visible: true, scale, y, rot: 0};
};

export const ease = Easing.bezier(0.2, 0.9, 0.1, 1); // saída rápida, chegada macia
export const prog = (frame: number, a: number, b: number, e = ease) =>
  interpolate(frame, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
