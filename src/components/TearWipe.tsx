import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tornRectPath} from '../lib/torn';
// Transição "papel arrancado": envolve a cena que SAI. A cena que entra fica por baixo
// (Sequence anterior na árvore). p: 0→1 empurra a borda rasgada da esquerda p/ direita,
// revelando a de baixo. Borda com fibra branca + sombra.
export const TearOut: React.FC<{p: number; seed?: string; children: React.ReactNode}> = ({p, seed = 'tw', children}) => {
  const W = 1920, H = 1080, SW = W + 600;
  const edgeX = -150 + (W + 300) * p;           // x da borda rasgada
  const ox = edgeX - SW;                          // a "folha" vai de ox até edgeX
  const sheet = tornRectPath(SW, H + 200, seed, {jag: 24, density: 4, edges: ['l']});
  // a folha restante fica à DIREITA da borda: espelhamos com edges 'l' e posicionamos em edgeX
  const keep = `translate(${edgeX}px, -100px)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `path('${sheet}')`, transform: keep}}>
        <AbsoluteFill style={{transform: `translate(${-edgeX}px, 100px)`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(-12px 0 14px rgba(0,0,0,0.4))'}}>
        <path d={sheet} transform={`translate(${edgeX} -100)`} fill="none" stroke="#F4F1EA" strokeWidth={16} />
      </svg>
      {void ox}
    </AbsoluteFill>
  );
};
