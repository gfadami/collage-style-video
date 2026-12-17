import React from 'react';
import {tornRectPath} from '../lib/torn';

// Pedaço de papel rasgado: borda branca de fibra + recorte dentado + sombra curta.
export const TornPaper: React.FC<{
  w: number; h: number; seed: string; fill?: string; fiber?: string; jag?: number;
  edges?: ('t'|'r'|'b'|'l')[]; shadow?: boolean; style?: React.CSSProperties; children?: React.ReactNode;
}> = ({w, h, seed, fill = '#fff', fiber = '#F4F1EA', jag = 5, edges, shadow = true, style, children}) => {
  const pad = 4;
  const outer = tornRectPath(w + pad * 2, h + pad * 2, seed + 'o', {jag: jag * 1.1, edges});
  const inner = tornRectPath(w, h, seed + 'i', {jag, edges});
  return (
    <div style={{position: 'absolute', width: w, height: h, filter: shadow ? 'drop-shadow(3px 5px 4px rgba(0,0,0,0.28))' : undefined, ...style}}>
      <svg width={w + pad * 2} height={h + pad * 2} style={{position: 'absolute', left: -pad, top: -pad, overflow: 'visible'}}>
        <path d={outer} fill={fiber} />
      </svg>
      <div style={{position: 'absolute', inset: 0, clipPath: `path('${inner}')`, background: fill, overflow: 'hidden'}}>{children}</div>
    </div>
  );
};
