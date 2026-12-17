import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useSteppedFrame} from '../lib/stepped';

// Fundo de papel: cor base + fibras (feTurbulence) + manchas leves + vinheta.
export const Paper: React.FC<{color: string; dark?: boolean; seed?: number}> = ({color, dark, seed = 3}) => (
  <AbsoluteFill style={{backgroundColor: color}}>
    <svg width="100%" height="100%" style={{position: 'absolute', opacity: dark ? 0.22 : 0.35, mixBlendMode: dark ? 'screen' : 'multiply'}}>
      <filter id={`paper${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9 0.02" numOctaves={2} seed={seed} />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.43  0 0 0 0 0.40  0 0 0 0.55 -0.12" />
      </filter>
      <filter id={`blot${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves={3} seed={seed + 7} />
        <feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.37  0 0 0 0 0.33  0 0 0 0.5 -0.18" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#paper${seed})`} />
      <rect width="100%" height="100%" filter={`url(#blot${seed})`} />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.18) 100%)'}} />
  </AbsoluteFill>
);

// Grão de filme por cima de TUDO, trocando a cada 2 quadros.
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.14}) => {
  const f = useSteppedFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity, mixBlendMode: 'overlay'}}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={(f / 2) % 97} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
