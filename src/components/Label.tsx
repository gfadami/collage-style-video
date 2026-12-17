import React from 'react';
import {TornPaper} from './TornPaper';
import {fonts} from '../theme';
import {rrange} from '../lib/random';

// Palavra recortada de revista: tira de papel rasgada + texto. Cada palavra tem seu tamanho/rotação.
export const Label: React.FC<{
  text: string; seed: string; size?: number; font?: keyof typeof fonts; bg?: string; color?: string;
  x: number; y: number; rot?: number; italic?: boolean; upper?: boolean; padX?: number;
}> = ({text, seed, size = 72, font = 'block', bg = '#F4F1EA', color = '#121014', x, y, rot, italic, upper, padX = 0.28}) => {
  // largura média por caractere (em em) medida nos renders de teste; label inclui o tracking de 0.08em
  const charW = ({impact: 0.5, label: 0.62, mono: 0.62, block: 0.7, serifItalic: 0.56, hand: 0.45, body: 0.6} as Record<string, number>)[font] ?? 0.66;
  const w = Math.round(text.length * size * charW + size * padX * 2);
  const h = Math.round(size * 1.28);
  const r = rot ?? rrange(seed + 'rot', -3, 3);
  return (
    <TornPaper w={w} h={h} seed={seed} fill={bg} jag={3} edges={['l', 'r']} style={{left: x, top: y, transform: `rotate(${r}deg)`}}>
      <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: fonts[font], fontSize: size, color, fontStyle: italic ? 'italic' : 'normal', fontWeight: italic ? 900 : undefined,
        textTransform: upper ? 'uppercase' : 'none', letterSpacing: font === 'label' ? '0.08em' : '-0.01em', lineHeight: 1, whiteSpace: 'nowrap'}}>
        {text}
      </div>
    </TornPaper>
  );
};
