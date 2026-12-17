import './fonts';
import React from 'react';
import {Composition, Sequence, AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS} from './theme';
import {SceneEditorial} from './scenes/SceneEditorial';
import {ScenePop} from './scenes/ScenePop';
import {TearOut} from './components/TearWipe';
import {Grain} from './components/Paper';
import {prog} from './lib/stepped';
import {RootsPiloto} from './videos/roots/Video';
import {TOTAL as ROOTS_TOTAL} from './videos/roots/script';
import {Easing} from 'remotion';

const A = 84, T = 12, B = 96;

const Demo: React.FC = () => {
  const f = Math.floor(useCurrentFrame() / 2) * 2;
  const p = prog(f, A - T, A, Easing.inOut(Easing.cubic)); // transições: in-out, nunca ease-out brusco
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={A - T} durationInFrames={B + T}><ScenePop /></Sequence>
      <Sequence from={0} durationInFrames={A}>
        <TearOut p={p}><SceneEditorial /></TearOut>
      </Sequence>
      <Grain />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CollageDemo" component={Demo} durationInFrames={A + B} fps={FPS} width={1920} height={1080} />
    <Composition id="Editorial" component={SceneEditorial} durationInFrames={A} fps={FPS} width={1920} height={1080} />
    <Composition id="Pop" component={ScenePop} durationInFrames={B} fps={FPS} width={1920} height={1080} />
    <Composition id="RootsPiloto" component={RootsPiloto} durationInFrames={ROOTS_TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{captions: true}} />
    <Composition id="RootsPilotoLimpo" component={RootsPiloto} durationInFrames={ROOTS_TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{captions: false}} />
  </>
);
