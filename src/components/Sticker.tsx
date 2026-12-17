import React from 'react';
// Contorno branco de "adesivo recortado" em volta de QUALQUER coisa com alfa (PNG recortado, SVG).
// Implementado com feMorphology (dilata o alfa) — 100% código, sem pré-processamento.
let n = 0;
export const Sticker: React.FC<{border?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({border = 10, color = '#fff', children, style}) => {
  const id = React.useMemo(() => `stk${n++}`, []);
  return (
    <div style={{position: 'absolute', filter: `url(#${id}) drop-shadow(4px 6px 5px rgba(0,0,0,0.3))`, ...style}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={border} result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={1} seed={4} result="n" />
          <feDisplacementMap in="d" in2="n" scale={border * 0.8} result="dd" />
          <feFlood floodColor={color} />
          <feComposite in2="dd" operator="in" result="edge" />
          <feMerge><feMergeNode in="edge" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </svg>
      {children}
    </div>
  );
};
