import React from 'react';
import {AbsoluteFill} from 'remotion';
import {palettes, fonts} from '../theme';
import {Paper} from '../components/Paper';
import {Label} from '../components/Label';
import {RayBurst} from '../components/RayBurst';
import {Sticker} from '../components/Sticker';
import {Vinyl} from '../components/Props';
import {Halftone} from '../components/Halftone';
import {Camera, Layer} from '../components/Camera';
import {useSteppedFrame, boil, snapIn, prog} from '../lib/stepped';
import {rrange} from '../lib/random';

const P = palettes.editorial;

// Barras de papel preto/vermelho que entram deslizando com tremor (estilo "minzowo").
const Bars: React.FC<{f: number}> = ({f}) => (
  <>
    {Array.from({length: 9}).map((_, i) => {
      const start = 2 + i * 2;
      const p = prog(f, start, start + 8);
      const y = 140 + i * 92 + rrange('by' + i, -20, 20);
      const w = rrange('bw' + i, 180, 620);
      const x = rrange('bx' + i, -100, 1700);
      const b = boil('bar' + i, f, 2.5, 0.2, 2);
      return <div key={i} style={{position: 'absolute', left: x + (1 - p) * (i % 2 ? 900 : -900) + b.x, top: y + b.y,
        width: w, height: rrange('bh' + i, 8, 26), background: i % 3 === 0 ? P.red : P.ink, opacity: p > 0 ? 1 : 0}} />;
    })}
  </>
);

export const SceneEditorial: React.FC = () => {
  const f = useSteppedFrame();
  const burst = prog(f, 26, 40);
  const vin = snapIn(f, 10);
  const vb = boil('vin', f);
  const words = [
    {t: 'A HISTÓRIA', s: 'w1', x: 700, y: 300, size: 120, font: 'impact' as const, at: 14},
    {t: 'do', s: 'w2', x: 1180, y: 440, size: 110, font: 'serifItalic' as const, at: 18, bg: P.red, italic: true},
    {t: 'SHOEGAZE', s: 'w3', x: 640, y: 560, size: 150, font: 'block' as const, at: 22, bg: P.ink, color: P.paper},
  ];
  return (
    <AbsoluteFill>
      <Paper color={P.paper} />
      <Camera>
        <Layer depth={0.2}>
          <RayBurst cx={960} cy={560} p={burst} colors={[P.ink, P.red, P.paperDark, P.ink]} seed="rb" count={14} />
        </Layer>
        <Layer depth={0.5}>
          <Bars f={f} />
          {vin.visible && (
            <Sticker border={9} style={{left: 140 + vb.x, top: 260 + vin.y + vb.y, transform: `scale(${vin.scale}) rotate(${-8 + vb.r}deg)`}}>
              <Halftone round w={460} h={460} dot={8} ink={P.ink} paper={P.paper}>
                <Vinyl size={460} label={P.red} spin={f * 1.5} />
              </Halftone>
            </Sticker>
          )}
        </Layer>
        <Layer depth={1}>
          {words.map((w) => {
            const s = snapIn(f, w.at, 5);
            const b = boil(w.s, f, 1.5, 0.4);
            if (!s.visible) return null;
            return (
              <div key={w.s} style={{position: 'absolute', left: b.x, top: s.y + b.y, transform: `scale(${s.scale})`, transformOrigin: `${w.x}px ${w.y}px`, width: 1920, height: 1080}}>
                <Label text={w.t} seed={w.s} x={w.x} y={w.y} size={w.size} font={w.font} bg={w.bg} color={w.color} italic={w.italic} />
              </div>
            );
          })}
          {f >= 30 && (
            <div style={{position: 'absolute', left: 1340, top: 800, fontFamily: fonts.mono, fontSize: 30, color: P.ink, transform: 'rotate(-2deg)'}}>
              ▲ REINO UNIDO, 1988–1993
            </div>
          )}
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
