import React from 'react';
import {AbsoluteFill} from 'remotion';
import {palettes, fonts} from '../theme';
import {Paper} from '../components/Paper';
import {TornPaper} from '../components/TornPaper';
import {Label} from '../components/Label';
import {Sticker} from '../components/Sticker';
import {Cassette, Polaroid, Vinyl} from '../components/Props';
import {Halftone} from '../components/Halftone';
import {Camera, Layer} from '../components/Camera';
import {useSteppedFrame, boil, snapIn, prog} from '../lib/stepped';

const P = palettes.pop;

export const ScenePop: React.FC = () => {
  const f = useSteppedFrame();
  const strips = [
    {seed: 's1', w: 2300, h: 260, x: -200, y: 720, fill: P.mustard, rot: -6, at: 0},
    {seed: 's2', w: 2300, h: 140, x: -200, y: 650, fill: P.red, rot: -4, at: 2},
    {seed: 's3', w: 2300, h: 300, x: -200, y: 860, fill: P.paper, rot: -2, at: 4},
  ];
  const photos = [
    {at: 14, x: 1180, y: 170, r: 8, cap: 'LADO A — 1991'},
    {at: 21, x: 1250, y: 210, r: -5, cap: 'ESTÚDIO, 02:14'},
    {at: 28, x: 1210, y: 190, r: 3, cap: 'PEDAL #7'},
  ];
  const cas = snapIn(f, 8);
  const cb = boil('cas', f);
  return (
    <AbsoluteFill>
      <Paper color={P.sky} seed={9} />
      <Camera from={1.04} to={1}>
        <Layer depth={0.3}>
          {strips.map((s) => {
            const p = prog(f, s.at, s.at + 8);
            return <TornPaper key={s.seed} w={s.w} h={s.h} seed={s.seed} fill={s.fill} jag={14}
              style={{left: s.x + (1 - p) * -2400, top: s.y, transform: `rotate(${s.rot}deg)`}} />;
          })}
        </Layer>
        <Layer depth={0.7}>
          {cas.visible && (
            <Sticker border={12} style={{left: 160 + cb.x, top: 330 + cas.y + cb.y, transform: `scale(${cas.scale}) rotate(${-7 + cb.r}deg)`}}>
              <Cassette w={620} reel={f * 6} />
            </Sticker>
          )}
          {photos.map((ph, i) => {
            const s = snapIn(f, ph.at, 4);
            if (!s.visible) return null;
            return (
              <div key={i} style={{position: 'absolute', left: ph.x, top: ph.y + s.y, transform: `rotate(${ph.r}deg) scale(${s.scale})`}}>
                <Polaroid w={480} caption={ph.cap}>
                  <Halftone w={428} h={428} dot={6} ink={['#1F8FD6', '#E01C16', '#121014'][i]} paper="#F1EEE6">
                    <div style={{width: 428, height: 428, display: 'grid', placeItems: 'center', background: `radial-gradient(circle at ${30 + i * 20}% 40%, #fff, #555 70%)`}}>
                      <Vinyl size={300 - i * 40} spin={i * 40} />
                    </div>
                  </Halftone>
                </Polaroid>
              </div>
            );
          })}
        </Layer>
        <Layer depth={1}>
          {f >= 34 && <Label text="O SOM DA PAREDE" seed="lp1" x={150} y={120} size={96} font="impact" bg="#F4F1EA" color={P.red} />}
          {f >= 40 && (
            <div style={{position: 'absolute', left: 820, top: 150, fontFamily: fonts.hand, fontSize: 64, color: P.ink, transform: 'rotate(-4deg)'}}>
              ← distorção + reverb
            </div>
          )}
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
