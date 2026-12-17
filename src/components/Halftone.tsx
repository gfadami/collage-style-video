import React from 'react';
// Retícula (halftone) + duotone em código, aplicável a <Img>, <OffthreadVideo> ou SVG.
// 1) imagem em cinza + blur leve; 2) padrão de pontos em 'screen'; 3) contrast(18) colapsa em pontos P&B;
// 4) filtro SVG duotone mapeia preto→tinta e branco→papel.
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
let n = 0;
export const Halftone: React.FC<{w: number; h: number; dot?: number; ink?: string; paper?: string; round?: boolean; angle?: number; children: React.ReactNode}> = ({w, h, dot = 7, ink = '#121014', paper = '#E4E1DA', round, angle = 15, children}) => {
  const id = React.useMemo(() => `duo${n++}`, []);
  const [ir, ig, ib] = hex(ink), [pr, pg, pb] = hex(paper);
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', borderRadius: round ? '50%' : 0, filter: `url(#${id})`}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${ir} ${pr}`} />
            <feFuncG type="table" tableValues={`${ig} ${pg}`} />
            <feFuncB type="table" tableValues={`${ib} ${pb}`} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div style={{position: 'absolute', inset: 0, filter: 'contrast(18) grayscale(1)', background: '#fff'}}>
        <div style={{position: 'absolute', inset: 0, filter: `grayscale(1) blur(${dot * 0.28}px) contrast(1.2)`}}>{children}</div>
        <div style={{position: 'absolute', inset: '-20%', mixBlendMode: 'screen',
          backgroundImage: `radial-gradient(circle at center, #000 0, #000 ${dot * 0.18}px, #fff ${dot * 0.62}px)`,
          backgroundSize: `${dot}px ${dot}px`, transform: `rotate(${angle}deg)`}} />
      </div>
    </div>
  );
};
