import React from 'react';
import {AbsoluteFill} from 'remotion';
import {fonts} from '../../theme';
import {rrange} from '../../lib/random';
import {boil, snapIn} from '../../lib/stepped';
import {BRAZIL, proj} from './props';

// Envolve um elemento com entrada "snap" + boil. Some antes de `at`.
export const Snap: React.FC<{f: number; at: number; seed: string; x: number; y: number; rot?: number; dur?: number; amp?: number; until?: number; children: React.ReactNode}> = ({f, at, seed, x, y, rot = 0, dur = 6, amp = 1.3, until, children}) => {
  const s = snapIn(f, at, dur); const b = boil(seed, f, amp);
  if (!s.visible || (until !== undefined && f >= until)) return null;
  return <div style={{position: 'absolute', left: x + b.x, top: y + s.y + b.y, transform: `scale(${s.scale}) rotate(${rot + b.r}deg)`, transformOrigin: 'center'}}>{children}</div>;
};

// Mapa do Brasil como recorte de papel: contorno com rasgo leve + borda branca + sombra.
export const PaperMap: React.FC<{k: number; fill?: string; fiber?: string; children?: React.ReactNode; fillP?: number; fillColor?: string}> = ({k, fill = '#E8DFC9', fiber = '#F4F1EA', children, fillP, fillColor = '#F5D90A'}) => {
  const p = proj(k);
  const pts = BRAZIL.map((q, i) => { const [x, y] = p(q); return [x + rrange('mx' + i, -2, 2), y + rrange('my' + i, -2, 2)]; });
  const d = 'M' + pts.map((q) => q.join(',')).join('L') + 'Z';
  const W = 42 * k, H = 42 * k;
  return (
    <svg width={W} height={H} style={{overflow: 'visible', filter: 'drop-shadow(4px 7px 6px rgba(0,0,0,0.3))'}}>
      <defs><clipPath id={`bz${k}`}><path d={d} /></clipPath></defs>
      <path d={d} fill={fiber} stroke={fiber} strokeWidth={12} strokeLinejoin="round" />
      <path d={d} fill={fill} />
      {fillP !== undefined && <rect x={0} y={H * (1 - fillP)} width={W} height={H} fill={fillColor} clipPath={`url(#bz${k})`} />}
      {children}
    </svg>
  );
};

// Alfinete + rótulo com linha guia (modo Explicativo).
export const Pin: React.FC<{x: number; y: number; label: string; sub?: string; dx?: number; dy?: number; color?: string; ink?: string}> = ({x, y, label, sub, dx = 60, dy = -50, color = '#D2463F', ink = '#121014'}) => (
  <g>
    <circle cx={x} cy={y} r={13} fill={color} stroke="#F4F1EA" strokeWidth={4} />
    <polyline points={`${x},${y} ${x + dx * 0.4},${y + dy} ${x + dx},${y + dy}`} fill="none" stroke={ink} strokeWidth={2.5} />
    <rect x={x + dx + 6} y={y + dy - 30} width={11} height={11} fill={color} />
    <text x={x + dx + 24} y={y + dy - 18} fontFamily={fonts.label} fontWeight={600} fontSize={34} letterSpacing="0.08em" fill={ink}>{label}</text>
    {sub && <text x={x + dx + 24} y={y + dy + 16} fontFamily={fonts.mono} fontSize={22} fill={ink}>{sub}</text>}
  </g>
);

// Legenda da narração (versão de teste, para gravar por cima). Fica fora do estilo colagem.
export const Caption: React.FC<{text?: string}> = ({text}) => !text ? null : (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 56, pointerEvents: 'none'}}>
    <div style={{maxWidth: 1500, background: 'rgba(10,10,12,0.78)', color: '#F4F1EA', fontFamily: fonts.body, fontWeight: 800, fontSize: 38, lineHeight: 1.3, padding: '10px 22px', textAlign: 'center'}}>{text}</div>
  </AbsoluteFill>
);

// Texto de máquina de escrever: 1 caractere a cada 2 quadros.
export const Typewriter: React.FC<{f: number; at: number; text: string; size: number; color: string; every?: number}> = ({f, at, text, size, color, every = 2}) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) / every) + 1));
  if (f < at) return null;
  return <div style={{fontFamily: fonts.mono, fontSize: size, color, letterSpacing: '0.04em', whiteSpace: 'pre'}}>{text.slice(0, n)}<span style={{opacity: Math.floor(f / 6) % 2 ? 1 : 0}}>▌</span></div>;
};
