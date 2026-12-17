import React from 'react';
import {rrange} from '../lib/random';
// Feixes radiais irregulares que "explodem" do centro (ênfase de frase / revelação).
export const RayBurst: React.FC<{cx: number; cy: number; p: number; colors: string[]; seed: string; count?: number; len?: number}> = ({cx, cy, p, colors, seed, count = 12, len = 1400}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    {Array.from({length: count}).map((_, i) => {
      const a0 = (i / count) * Math.PI * 2 + rrange(seed + i, -0.12, 0.12);
      const wdt = rrange(seed + 'w' + i, 0.05, 0.16);
      const L = len * p * rrange(seed + 'l' + i, 0.6, 1.1);
      const r0 = 60 * p;
      const pts = [
        [cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0],
        [cx + Math.cos(a0 - wdt) * L, cy + Math.sin(a0 - wdt) * L],
        [cx + Math.cos(a0 + wdt) * L, cy + Math.sin(a0 + wdt) * L],
      ];
      return <polygon key={i} points={pts.map((q) => q.join(',')).join(' ')} fill={colors[i % colors.length]} />;
    })}
  </svg>
);
