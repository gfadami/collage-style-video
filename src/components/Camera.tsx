import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {useSteppedFrame} from '../lib/stepped';
// Câmera da cena: empurrão lento, TAMBÉM em 2s (referências seguram ~50–75% dos quadros) + parallax por profundidade.
export const CameraCtx = React.createContext({push: 0});
export const Camera: React.FC<{from?: number; to?: number; children: React.ReactNode}> = ({from = 1, to = 1.06, children}) => {
  const f = useSteppedFrame(); const {durationInFrames} = useVideoConfig();
  const p = f / durationInFrames;
  const s = from + (to - from) * p;
  return (
    <CameraCtx.Provider value={{push: p}}>
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>
    </CameraCtx.Provider>
  );
};
// depth 0 = fundo (quase parado), 1 = frente (move mais).
export const Layer: React.FC<{depth: number; children: React.ReactNode}> = ({depth, children}) => {
  const {push} = React.useContext(CameraCtx);
  const s = 1 + push * 0.08 * depth;
  return <AbsoluteFill style={{transform: `scale(${s}) translateY(${-push * 20 * depth}px)`}}>{children}</AbsoluteFill>;
};
