import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, Easing} from 'remotion';
import {scenes, TEAR} from './script';
import {SCENES} from './scenes';
import {Caption} from './kit';
import {TearOut} from '../../components/TearWipe';
import {Grain} from '../../components/Paper';
import {prog} from '../../lib/stepped';

const SceneWrap: React.FC<{i: number}> = ({i}) => {
  const s = scenes[i]; const C = SCENES[s.id];
  const f = Math.floor(useCurrentFrame() / 2) * 2;
  if (s.out !== 'tear') return <C s={s} />;
  const p = prog(f, s.dur, s.dur + TEAR, Easing.inOut(Easing.cubic));
  return <TearOut p={p} seed={'tear' + i}><C s={s} /></TearOut>;
};

export const RootsPiloto: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const fr = useCurrentFrame();
  const cur = scenes.find((s) => fr >= s.start && fr < s.start + s.dur);
  const line = cur?.lines.find((l) => fr - cur.start >= l.from && fr - cur.start < l.to);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* ordem reversa: a cena que sai fica por cima durante o rasgo */}
      {[...scenes].map((s, i) => ({s, i})).reverse().map(({s, i}) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.dur + (s.out === 'tear' ? TEAR : 0)}>
          <SceneWrap i={i} />
        </Sequence>
      ))}
      <Grain />
      {captions && <Caption text={line?.text} />}
    </AbsoluteFill>
  );
};
