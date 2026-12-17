import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {palettes, fonts} from '../../theme';
import {Paper} from '../../components/Paper';
import {Label} from '../../components/Label';
import {Sticker} from '../../components/Sticker';
import {RayBurst} from '../../components/RayBurst';
import {Halftone} from '../../components/Halftone';
import {TornPaper} from '../../components/TornPaper';
import {Vinyl} from '../../components/Props';
import {Camera, Layer} from '../../components/Camera';
import {useSteppedFrame, prog, boil} from '../../lib/stepped';
import {rrange} from '../../lib/random';
import {tornRectPath} from '../../lib/torn';
import {Scene} from './script';
import {Snap, PaperMap, Pin, Typewriter} from './kit';
import {ElectricGuitar, AcousticGuitar, Generator, Microphone, Alfaia, Zabumba, Metronome, VillageRing, CITIES, proj} from './props';

const E = palettes.editorial, X = palettes.explainer, A = palettes.arquivo;
type SP = {s: Scene};
const L = (s: Scene, i: number) => s.lines[i] ?? {from: 0, to: s.dur, text: ''};

// 1 · DATA — preto, máquina de escrever, "MATO GROSSO" em tira vermelha
export const SData: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0);
  return (
    <AbsoluteFill>
      <Paper color="#0B0B0B" dark seed={11} />
      <div style={{position: 'absolute', left: 260, top: 380}}>
        <Typewriter f={f} at={6} text="5 DE NOVEMBRO DE 1995" size={64} color="#EFEDE8" />
      </div>
      <Snap f={f} at={l.from + 26} seed="mt1" x={0} y={0} rot={-2}><Label text="INTERIOR DE" seed="mt1" x={260} y={500} size={46} font="label" bg="#EFEDE8" color="#0B0B0B" /></Snap>
      <Snap f={f} at={l.from + 34} seed="mt2" x={0} y={0}><Label text="MATO GROSSO" seed="mt2" x={560} y={570} size={130} font="impact" bg={E.red} color="#0B0B0B" rot={-3} /></Snap>
    </AbsoluteFill>
  );
};

// 2 · ALDEIA — aldeia vista de cima (esquemática) + guitarra recortada no pátio
export const SAldeia: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  return (
    <AbsoluteFill>
      <Paper color="#D9C9A8" seed={12} />
      <Camera from={1.0} to={1.1}>
        <Layer depth={0.2}>
          <div style={{position: 'absolute', left: 900, top: 40}}>
            <VillageRing size={1000} p={prog(f, 0, 30)} />
          </div>
        </Layer>
        <Layer depth={0.7}>
          <Snap f={f} at={l.from + Math.round(t * 0.15)} seed="eg" x={1150} y={460} rot={-18}>
            <Sticker border={10}><ElectricGuitar w={520} /></Sticker>
          </Snap>
          <Snap f={f} at={l.from + Math.round(t * 0.25)} seed="mic" x={1560} y={360} rot={8}>
            <Sticker border={10}><Microphone h={300} /></Sticker>
          </Snap>
        </Layer>
        <Layer depth={1}>
          <Snap f={f} at={l.from + 4} seed="a1" x={0} y={0}><Label text="UMA DAS MAIORES" seed="a1" x={150} y={250} size={60} font="label" bg="#F4F1EA" upper /></Snap>
          <Snap f={f} at={l.from + 10} seed="a2" x={0} y={0}><Label text="BANDAS DE METAL" seed="a2" x={150} y={350} size={110} font="block" bg={E.ink} color="#F4F1EA" rot={-2} /></Snap>
          <Snap f={f} at={l.from + Math.round(t * 0.55)} seed="a3" x={0} y={0}><Label text="numa aldeia" seed="a3" x={200} y={520} size={84} font="serifItalic" italic bg={E.red} /></Snap>
          <Snap f={f} at={l.from + Math.round(t * 0.7)} seed="a4" x={0} y={0}><Label text="XAVANTE" seed="a4" x={260} y={630} size={140} font="impact" bg="#F4F1EA" rot={2} /></Snap>
          {f > l.from + t * 0.8 && <div style={{position: 'absolute', left: 1240, top: 980, fontFamily: fonts.mono, fontSize: 26, color: E.ink}}>▲ ALDEIA PIMENTEL BARBOSA · MT</div>}
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};

// 3 · GERADOR — o gerador vibra; quando "para", a luz pisca e apaga.
export const SGerador: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0);
  const off = l.to - 6;
  const on = f < off;
  const flick = f >= off && f < off + 12 ? Math.floor((f - off) / 2) % 2 === 0 : f < off;
  const b = boil('gen', f, on ? 4 : 0.6, on ? 0.8 : 0.1, 2);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {flick || f < off ? (
        <AbsoluteFill>
          <Paper color={E.paper} seed={13} />
          <Snap f={f} at={2} seed="gx" x={660 + b.x} y={250 + b.y} rot={-3}><Sticker border={12}><Generator w={600} on={on} /></Sticker></Snap>
          <Snap f={f} at={10} seed="g1" x={0} y={0}><Label text="NO MEIO DA GRAVAÇÃO" seed="g1" x={180} y={130} size={64} font="label" bg={E.ink} color="#F4F1EA" upper /></Snap>
          {on && Array.from({length: 6}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 620 + rrange('vl' + i + Math.floor(f / 2), 0, 700), top: 230 + rrange('vt' + i + Math.floor(f / 2), 0, 500), width: 26, height: 5, background: E.ink, transform: `rotate(${rrange('vr' + i, -60, 60)}deg)`}} />
          ))}
          <Snap f={f} at={off - 10} seed="g2" x={0} y={0}><Label text="o gerador para." seed="g2" x={1120} y={800} size={90} font="serifItalic" italic bg={E.red} /></Snap>
        </AbsoluteFill>
      ) : (
        <div style={{position: 'absolute', left: 0, right: 0, top: 510, textAlign: 'center', fontFamily: fonts.mono, fontSize: 26, color: '#5a5a5e'}}>[ silêncio ]</div>
      )}
    </AbsoluteFill>
  );
};

// 4 · VENDAS — discos se multiplicam; contador de cópias
export const SVendas: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  const cStart = l.from + Math.round(t * 0.45);
  const n = Math.round(interpolate(f, [cStart, cStart + 30], [0, 2000000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <AbsoluteFill>
      <Paper color={E.paper} seed={14} />
      <RayBurst cx={960} cy={540} p={prog(f, cStart - 6, cStart + 10)} colors={[E.ink, E.red, E.paperDark]} seed="vr" count={16} />
      {Array.from({length: 14}).map((_, i) => {
        const at = l.from + 2 + i * 3;
        const x = (i % 7) * 270 - 40 + rrange('vx' + i, -30, 30), y = Math.floor(i / 7) * 560 - 120 + rrange('vy' + i, -40, 60);
        return <Snap key={i} f={f} at={at} seed={'vd' + i} x={x} y={y} rot={rrange('vrr' + i, -20, 20)} dur={4}>
          <Halftone round w={300} h={300} dot={7} ink={E.ink} paper={E.paper}><Vinyl size={300} label={E.red} spin={f * 3 + i * 40} /></Halftone>
        </Snap>;
      })}
      {f >= cStart && (
        <>
          <Label text={n.toLocaleString('pt-BR') + '+'} seed="cnt" x={430} y={380} size={190} font="impact" bg="#F4F1EA" color={E.ink} rot={-2} />
          <Snap f={f} at={cStart + 30} seed="cp" x={0} y={0}><Label text="cópias" seed="cp" x={1180} y={600} size={110} font="serifItalic" italic bg={E.red} /></Snap>
        </>
      )}
    </AbsoluteFill>
  );
};

// 5 · RACHA — a folha "A BANDA" se rasga ao meio e as metades se afastam
export const SRacha: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  const split = l.from + Math.round(t * 0.72);
  const p = prog(f, split, split + 10);
  const W = 1100, H = 520, x0 = 410, y0 = 260;
  const tear = Array.from({length: 18}).map((_, i) => [W / 2 + rrange('tr' + i, -40, 40), (i / 17) * (H + 40) - 20]);
  const leftClip = `polygon(0 -40px, ${tear.map(([x, y]) => `${x}px ${y}px`).join(',')}, 0 ${H + 40}px)`;
  const rightClip = `polygon(${W}px -40px, ${tear.map(([x, y]) => `${x}px ${y}px`).join(',')}, ${W}px ${H + 40}px)`;
  const sheet = (
    <TornPaper w={W} h={H} seed="sheet" fill={E.ink} jag={8} shadow={false}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.impact, fontSize: 260, color: '#F4F1EA', letterSpacing: '-0.01em'}}>A BANDA</div>
    </TornPaper>
  );
  return (
    <AbsoluteFill>
      <Paper color={E.paper} seed={15} />
      <Snap f={f} at={l.from + 4} seed="r1" x={0} y={0}><Label text="NO MESMO ANO" seed="r1" x={140} y={110} size={56} font="label" bg={E.red} color={E.ink} upper /></Snap>
      <Snap f={f} at={l.from} seed="rs" x={0} y={0} amp={1}>
        <div style={{position: 'absolute', left: x0 - p * 170, top: y0 + p * 30, width: W, height: H, clipPath: leftClip, transform: `rotate(${-p * 7}deg)`, filter: 'drop-shadow(4px 8px 8px rgba(0,0,0,.35))'}}>{sheet}</div>
        <div style={{position: 'absolute', left: x0 + p * 170, top: y0 - p * 20, width: W, height: H, clipPath: rightClip, transform: `rotate(${p * 6}deg)`, filter: 'drop-shadow(4px 8px 8px rgba(0,0,0,.35))'}}>{sheet}</div>
      </Snap>
      <Snap f={f} at={split + 8} seed="r2" x={0} y={0}><Label text="rachou." seed="r2" x={1250} y={800} size={110} font="serifItalic" italic bg={E.red} /></Snap>
      {f >= split + 14 && <div style={{position: 'absolute', left: 160, top: 900, fontFamily: fonts.mono, fontSize: 30, color: E.ink}}>▲ DEZEMBRO, 1996</div>}
    </AbsoluteFill>
  );
};

// 6 · TÍTULO — ROOTS em letras de resgate; raízes crescem por baixo
const LETTERS = [
  {c: 'R', font: 'impact', bg: E.red, color: E.ink, size: 300, rot: -4},
  {c: 'O', font: 'block', bg: E.ink, color: '#F4F1EA', size: 240, rot: 3},
  {c: 'O', font: 'serifItalic', bg: '#F4F1EA', color: E.ink, size: 270, rot: -2},
  {c: 'T', font: 'impact', bg: '#F4F1EA', color: E.red, size: 300, rot: 5},
  {c: 'S', font: 'block', bg: E.red, color: '#F4F1EA', size: 250, rot: -3},
] as const;
const ROOT_PATHS = Array.from({length: 9}).map((_, i) => {
  let x = 560 + i * 100, y = 700; let d = `M${x},${y}`;
  for (let k = 0; k < 7; k++) { x += rrange(`rx${i}${k}`, -55, 55); y += rrange(`ry${i}${k}`, 35, 70); d += ` Q${x + rrange(`rq${i}${k}`, -40, 40)},${y - 30} ${x},${y}`; }
  return d;
});
export const STitulo: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l0 = L(s, 0), l1 = L(s, 1);
  const g = prog(f, l1.from, l1.to);
  return (
    <AbsoluteFill>
      <Paper color={E.paper} seed={16} />
      <Camera from={1} to={1.05}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {ROOT_PATHS.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 3 === 0 ? E.red : E.ink} strokeWidth={i % 2 ? 6 : 10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, g * rrange('rg' + i, 1, 1.6))} />)}
        </svg>
        <Snap f={f} at={l0.from} seed="t0" x={0} y={0}><Label text="ESTA É A HISTÓRIA DE" seed="t0" x={560} y={180} size={56} font="label" bg={E.ink} color="#F4F1EA" upper /></Snap>
        {LETTERS.map((L_, i) => (
          <Snap key={i} f={f} at={l0.from + 14 + i * 3} seed={'L' + i} x={0} y={0} dur={5}>
            <Label text={L_.c} seed={'L' + i} x={470 + i * 205} y={330} size={L_.size} font={L_.font} bg={L_.bg} color={L_.color} rot={L_.rot} italic={L_.font === 'serifItalic'} padX={0.12} />
          </Snap>
        ))}
        {g > 0.35 && <div style={{position: 'absolute', left: 1330, top: 860, fontFamily: fonts.hand, fontSize: 64, color: E.ink, transform: 'rotate(-5deg)'}}>← o que brotou, 30 anos depois</div>}
      </Camera>
    </AbsoluteFill>
  );
};

// 7 · VINHETA (provisória) — MICROFONIA
export const SVinheta: React.FC<SP> = () => {
  const f = useSteppedFrame();
  const word = 'MICROFONIA'.split('');
  const styles = [['impact', E.red, E.ink], ['block', '#F4F1EA', E.ink], ['serifItalic', E.ink, '#F4F1EA'], ['impact', '#F4F1EA', E.red], ['block', E.red, '#F4F1EA']] as const;
  return (
    <AbsoluteFill>
      <Paper color="#0B0B0B" dark seed={17} />
      <RayBurst cx={960} cy={500} p={prog(f, 18, 32)} colors={[E.red, '#1d1c1f', '#2a2a2c']} seed="vv" count={18} />
      <Snap f={f} at={4} seed="vm" x={860} y={120} rot={-6}><Sticker border={10}><Microphone h={260} /></Sticker></Snap>
      {word.map((c, i) => {
        const st = styles[i % styles.length];
        return <Snap key={i} f={f} at={10 + i * 2} seed={'mc' + i} x={0} y={0} dur={4}>
          <Label text={c} seed={'mc' + i} x={250 + i * 145} y={430} size={170} font={st[0]} bg={st[1]} color={st[2]} italic={st[0] === 'serifItalic'} padX={0.1} rot={rrange('mr' + i, -6, 6)} />
        </Snap>;
      })}
      {f >= 44 && <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: fonts.mono, fontSize: 30, color: '#EFEDE8', letterSpacing: '0.3em'}}>HISTÓRIA DE MÚSICA EM RECORTES</div>}
    </AbsoluteFill>
  );
};

// Mapa grande usado nas cenas 8, 12 e 13
const K = 21; const pj = proj(K);
const MapWithPins: React.FC<{left: number; top: number; scale?: number; children?: React.ReactNode; fill?: string}> = ({left, top, scale = 1, children, fill}) => (
  <div style={{position: 'absolute', left, top, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
    <PaperMap k={K} fill={fill}>{children}</PaperMap>
  </div>
);

// 8 · BH
export const SBH: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  const [bx, by] = pj(CITIES.bh);
  return (
    <AbsoluteFill>
      <Paper color={A.paper} seed={18} />
      <Camera from={1} to={1.06}>
        <Snap f={f} at={2} seed="map" x={0} y={0} amp={0.8}>
          <MapWithPins left={700} top={60}>{f >= l.from + Math.round(t * 0.4) && <Pin x={bx} y={by} label="BELO HORIZONTE" sub="MINAS GERAIS" dx={-330} dy={140} />}</MapWithPins>
        </Snap>
        <Snap f={f} at={l.from + 4} seed="b1" x={0} y={0}><Label text="SEPULTURA" seed="b1" x={130} y={300} size={130} font="impact" bg={E.ink} color="#F4F1EA" rot={-3} /></Snap>
        <Snap f={f} at={l.from + Math.round(t * 0.7)} seed="b2" x={0} y={0}><Label text="anos 80" seed="b2" x={220} y={480} size={100} font="serifItalic" italic bg={E.red} /></Snap>
      </Camera>
    </AbsoluteFill>
  );
};

// 9 · MUNDO — linhas saindo de BH para fora do quadro; inglês, rápido, mundo
export const SMundo: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  const [bx, by] = pj(CITIES.bh); const ox = 140, oy = 160, sc = 0.8;
  const X0 = ox + bx * sc, Y0 = oy + by * sc;
  const targets = [[1980, 120], [2000, 420], [1990, 760], [1700, -40], [1300, -40]];
  const g = prog(f, l.from + t * 0.55, l.to);
  return (
    <AbsoluteFill>
      <Paper color={A.paper} seed={19} />
      <MapWithPins left={ox} top={oy} scale={sc}><Pin x={bx} y={by} label="BH" dx={-120} dy={110} /></MapWithPins>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {targets.map(([tx, ty], i) => <line key={i} x1={X0} y1={Y0} x2={X0 + (tx - X0) * g} y2={Y0 + (ty - Y0) * g} stroke={E.red} strokeWidth={5} strokeDasharray="16 12" />)}
      </svg>
      <Snap f={f} at={l.from + 2} seed="m1" x={0} y={0}><Label text="EM INGLÊS" seed="m1" x={980} y={160} size={110} font="block" bg="#F4F1EA" rot={-2} /></Snap>
      <Snap f={f} at={l.from + Math.round(t * 0.25)} seed="m2" x={0} y={0}><Label text="RÁPIDO" seed="m2" x={1120} y={340} size={150} font="impact" bg={E.red} rot={3} /></Snap>
      <Snap f={f} at={l.from + Math.round(t * 0.3)} seed="egm" x={980} y={560} rot={-12}><Sticker border={10}><ElectricGuitar w={560} body={E.ink} /></Sticker></Snap>
      <Snap f={f} at={l.from + Math.round(t * 0.6)} seed="m3" x={0} y={0}><Label text="o mundo do metal" seed="m3" x={900} y={820} size={90} font="serifItalic" italic bg={E.ink} color="#F4F1EA" rot={-1} /></Snap>
    </AbsoluteFill>
  );
};

// 10 · CHAOS A.D. — linha do tempo (modo Explicativo) e o Brasil "aparecendo"
export const SChaos: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l = L(s, 0); const t = l.to - l.from;
  const years = [1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993];
  const x0 = 140, x1 = 1180, y = 620;
  const g = prog(f, 2, 30);
  const xm = x0 + (x1 - x0);
  return (
    <AbsoluteFill>
      <Paper color={X.paper} dark seed={20} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#ffffff22 1px, transparent 1.5px)', backgroundSize: '48px 48px'}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={x0} y1={y} x2={x0 + (x1 - x0) * g} y2={y} stroke={X.accent} strokeWidth={6} />
        {years.map((yr, i) => {
          const x = x0 + (i / (years.length - 1)) * (x1 - x0);
          if ((x - x0) / (x1 - x0) > g + 0.001) return null;
          const big = yr === 1993;
          return <g key={yr}>
            <line x1={x} y1={y - (big ? 26 : 12)} x2={x} y2={y + (big ? 26 : 12)} stroke={X.accent} strokeWidth={big ? 6 : 3} />
            <text x={x} y={y + 64} textAnchor="middle" fontFamily={fonts.mono} fontSize={big ? 40 : 24} fill={big ? X.accent : '#8a8a8e'}>{yr}</text>
          </g>;
        })}
      </svg>
      {f >= l.from + 6 && (
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <polyline points={`${xm},${y - 30} ${xm},${y - 170} ${xm - 40},${y - 170}`} fill="none" stroke={X.ink} strokeWidth={2.5} />
          <rect x={xm - 380} y={y - 232} width={14} height={14} fill={X.red} />
          <text x={xm - 356} y={y - 214} fontFamily={fonts.label} fontWeight={600} fontSize={52} letterSpacing="0.08em" fill={X.ink}>CHAOS A.D.</text>
          <text x={xm - 356} y={y - 178} fontFamily={fonts.mono} fontSize={24} fill="#b9b6ae">SEPULTURA · 1993</text>
        </svg>
      )}
      <div style={{position: 'absolute', left: 1300, top: 170}}>
        <Snap f={f} at={l.from + Math.round(t * 0.45)} seed="bzc" x={0} y={0} amp={0.6}>
          <PaperMap k={13} fill="#2a2a2c" fiber="#3a3a3e" fillP={prog(f, l.from + t * 0.5, l.to)} fillColor={X.accent} />
        </Snap>
      </div>
      <Snap f={f} at={l.from + Math.round(t * 0.6)} seed="c3" x={0} y={0}><Label text="o Brasil aparece" seed="c3" x={1130} y={820} size={76} font="serifItalic" italic bg={X.accent} color="#121014" /></Snap>
    </AbsoluteFill>
  );
};

// 11 · KAIOWAS — metrônomo desacelera, percussão cresce, violão + nome da faixa
export const SKaiowas: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l0 = L(s, 0), l1 = L(s, 1);
  const half = l0.from + Math.round((l0.to - l0.from) * 0.45);
  const bpm = Math.round(interpolate(f, [l0.from, half], [180, 110], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const period = interpolate(bpm, [110, 180], [22, 12]);
  const ang = Math.sin((f / period) * Math.PI) * 28;
  const drumS = interpolate(f, [half, l0.to], [0.55, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Paper color={E.paper} seed={21} />
      <Snap f={f} at={l0.from} seed="met" x={130} y={250} rot={-4}><Sticker border={10}><Metronome h={420} angle={ang} /></Sticker></Snap>
      <Snap f={f} at={l0.from + 4} seed="bpm" x={0} y={0}><Label text={`${bpm} BPM`} seed="bpm" x={110} y={720} size={84} font="impact" bg={E.ink} color="#F4F1EA" /></Snap>
      <Snap f={f} at={l0.from + 8} seed="k1" x={0} y={0}><Label text="ANDAMENTO ↓" seed="k1" x={120} y={140} size={60} font="label" bg="#F4F1EA" upper /></Snap>
      {f >= half && <div style={{position: 'absolute', left: 560, top: 300, transform: `scale(${drumS})`, transformOrigin: '50% 100%'}}><Sticker border={10}><Alfaia w={400} /></Sticker></div>}
      <Snap f={f} at={half + 2} seed="k2" x={0} y={0}><Label text="PERCUSSÃO ↑" seed="k2" x={560} y={140} size={60} font="label" bg={E.red} upper /></Snap>
      <Snap f={f} at={l1.from + 2} seed="ag" x={1060} y={300} rot={-14}><Sticker border={10}><AcousticGuitar w={760} /></Sticker></Snap>
      <Snap f={f} at={l1.from + 10} seed="k3" x={0} y={0}><Label text="faixa acústica" seed="k3" x={1150} y={160} size={64} font="mono" bg="#F4F1EA" /></Snap>
      <Snap f={f} at={l1.from + Math.round((l1.to - l1.from) * 0.35)} seed="k4" x={0} y={0}><Label text="“Kaiowas”" seed="k4" x={1080} y={660} size={130} font="serifItalic" italic bg={E.red} rot={-3} /></Snap>
      <Snap f={f} at={l1.from + Math.round((l1.to - l1.from) * 0.7)} seed="k5" x={0} y={0}><Label text="NOME DE UM POVO INDÍGENA" seed="k5" x={1000} y={850} size={44} font="label" bg={E.ink} color="#F4F1EA" upper /></Snap>
    </AbsoluteFill>
  );
};

// 12 · CENA — Recife e a mistura: maracatu + guitarra, hardcore + forró
export const SCena: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l0 = L(s, 0), l1 = L(s, 1), l2 = L(s, 2);
  const sc = 0.72, ox = 1080, oy = 140;
  const [bx, by] = pj(CITIES.bh), [rx, ry] = pj(CITIES.recife);
  return (
    <AbsoluteFill>
      <Paper color={A.paper} seed={22} />
      <MapWithPins left={ox} top={oy} scale={sc}>
        <Pin x={bx} y={by} label="BH" dx={-130} dy={120} />
        {f >= l1.from && <Pin x={rx} y={ry} label="RECIFE" dx={-260} dy={-120} />}
      </MapWithPins>
      <Snap f={f} at={l0.from + 2} seed="c1" x={0} y={0}><Label text="não estava sozinha" seed="c1" x={110} y={90} size={80} font="serifItalic" italic bg={E.ink} color="#F4F1EA" /></Snap>
      <Snap f={f} at={l1.from + 4} seed="c2" x={0} y={0}><Label text="CHICO SCIENCE & NAÇÃO ZUMBI" seed="c2" x={110} y={240} size={40} font="label" bg="#F4F1EA" upper /></Snap>
      <Snap f={f} at={l1.from + Math.round((l1.to - l1.from) * 0.45)} seed="alf" x={110} y={340} rot={-6}><Sticker border={9}><Alfaia w={230} /></Sticker></Snap>
      <Snap f={f} at={l1.from + Math.round((l1.to - l1.from) * 0.5)} seed="c3" x={0} y={0}><Label text="MARACATU" seed="c3" x={370} y={360} size={90} font="impact" bg={E.red} /></Snap>
      <Snap f={f} at={l1.from + Math.round((l1.to - l1.from) * 0.6)} seed="c4" x={0} y={0}><Label text="+ guitarra pesada" seed="c4" x={380} y={490} size={64} font="serifItalic" italic bg="#F4F1EA" /></Snap>
      <Snap f={f} at={l2.from + 2} seed="c5" x={0} y={0}><Label text="RAIMUNDOS" seed="c5" x={110} y={640} size={40} font="label" bg="#F4F1EA" upper /></Snap>
      <Snap f={f} at={l2.from + Math.round((l2.to - l2.from) * 0.4)} seed="c6" x={0} y={0}><Label text="HARDCORE" seed="c6" x={110} y={720} size={100} font="impact" bg={E.ink} color="#F4F1EA" rot={-2} /></Snap>
      <Snap f={f} at={l2.from + Math.round((l2.to - l2.from) * 0.6)} seed="c7" x={0} y={0}><Label text="+ forró" seed="c7" x={560} y={760} size={90} font="serifItalic" italic bg={E.red} /></Snap>
      <Snap f={f} at={l2.from + Math.round((l2.to - l2.from) * 0.65)} seed="zab" x={780} y={640} rot={8}><Sticker border={9}><Zabumba w={260} /></Sticker></Snap>
    </AbsoluteFill>
  );
};

// 13 · LONGE — rota tracejada saindo de BH para o oeste; "Literalmente."
export const SLonge: React.FC<SP> = ({s}) => {
  const f = useSteppedFrame(); const l0 = L(s, 0), l1 = L(s, 1);
  const [bx, by] = pj(CITIES.bh), [ax, ay] = pj(CITIES.aldeia);
  const g = prog(f, l0.from + 10, l1.from + 6);
  const cx = (bx + ax) / 2, cy = Math.min(by, ay) - 120;
  const d = `M${bx},${by} Q${cx},${cy} ${ax},${ay}`;
  return (
    <AbsoluteFill>
      <Paper color={A.paper} seed={23} />
      <Camera from={1} to={1.12}>
        <MapWithPins left={560} top={40}>
          <Pin x={bx} y={by} label="BH" dx={110} dy={90} />
          <path d={d} fill="none" stroke={E.red} strokeWidth={8} strokeDasharray="18 14" pathLength={1000} style={{strokeDasharray: '18 14'}} />
          <rect x={0} y={0} width={0} height={0} />
          {/* máscara de progresso: cobre a rota ainda não percorrida */}
          <path d={d} fill="none" stroke="#E8DFC9" strokeWidth={14} pathLength={1} strokeDasharray="1 1" strokeDashoffset={-g} />
          {g >= 0.98 && <Pin x={ax} y={ay} label="?" dx={-110} dy={-100} />}
        </MapWithPins>
        <Snap f={f} at={l0.from + 2} seed="lg1" x={0} y={0}><Label text="MAX CAVALERA" seed="lg1" x={100} y={160} size={60} font="label" bg={E.ink} color="#F4F1EA" upper /></Snap>
        <Snap f={f} at={l0.from + Math.round((l0.to - l0.from) * 0.5)} seed="lg2" x={0} y={0}><Label text="MAIS LONGE" seed="lg2" x={100} y={270} size={130} font="impact" bg="#F4F1EA" rot={-3} /></Snap>
        <Snap f={f} at={l1.from} seed="lg3" x={0} y={0}><Label text="Literalmente." seed="lg3" x={900} y={820} size={110} font="serifItalic" italic bg={E.red} rot={-2} /></Snap>
      </Camera>
    </AbsoluteFill>
  );
};

export const SCENES: Record<string, React.FC<SP>> = {
  data: SData, aldeia: SAldeia, gerador: SGerador, vendas: SVendas, racha: SRacha, titulo: STitulo, vinheta: SVinheta,
  bh: SBH, mundo: SMundo, chaos: SChaos, kaiowas: SKaiowas, cena: SCena, longe: SLonge,
};
void boil; void tornRectPath;
