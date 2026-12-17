// Roteiro do piloto "Roots" — blocos 1 e 2 (0:00–1:40). Narração ainda não gravada:
// a duração de cada fala é estimada pelo número de palavras (narração calma ≈ 2,3 palavras/s).
export const FPS = 24;
export type SceneId = 'data' | 'aldeia' | 'gerador' | 'vendas' | 'racha' | 'titulo' | 'vinheta'
  | 'bh' | 'mundo' | 'chaos' | 'kaiowas' | 'cena' | 'longe';

type Raw = {id: SceneId; lines: string[]; pre?: number; post?: number; out?: 'cut' | 'tear'};
const RAW: Raw[] = [
  {id: 'data', pre: 1.8, post: 0.6, lines: ['Novembro de 1995. Interior de Mato Grosso.']},
  {id: 'aldeia', post: 0.4, lines: ['Uma das maiores bandas de metal do mundo está no pátio de uma aldeia xavante.']},
  {id: 'gerador', post: 1.6, lines: ['No meio da gravação, o gerador para.']},
  {id: 'vendas', post: 0.3, lines: ['O que saiu dali foi parar num disco que vendeu mais de dois milhões de cópias.']},
  {id: 'racha', post: 0.8, lines: ['No mesmo ano em que ele saiu, a banda rachou.']},
  {id: 'titulo', post: 1.0, out: 'tear', lines: ['Esta é a história de Roots.', 'E do que brotou dele trinta anos depois.']},
  {id: 'vinheta', pre: 3.6, out: 'tear', lines: []},
  {id: 'bh', post: 0.4, lines: ['O Sepultura nasceu em Belo Horizonte, nos anos 80.']},
  {id: 'mundo', post: 0.4, out: 'tear', lines: ['Cantava em inglês, tocava rápido e conquistou o mundo do metal.']},
  {id: 'chaos', post: 0.4, lines: ['Em 1993, no disco Chaos A.D., o Brasil começou a aparecer mais.']},
  {id: 'kaiowas', post: 0.6, out: 'tear', lines: ['O andamento caiu, a percussão cresceu,', 'e uma faixa acústica, “Kaiowas”, levava o nome de um povo indígena.']},
  {id: 'cena', post: 0.5, lines: ['E a banda não estava sozinha.', 'Em Recife, Chico Science e Nação Zumbi juntavam maracatu e guitarra pesada.', 'Os Raimundos misturavam hardcore com forró.']},
  {id: 'longe', post: 2.0, lines: ['Só que o Max Cavalera queria ir mais longe.', 'Literalmente.']},
];

const WPS = 2.3, GAP = 0.35;
const secs = (t: string) => Math.max(1.4, t.split(/\s+/).length / WPS);
const f = (s: number) => Math.round(s * FPS / 2) * 2; // múltiplos de 2 (animação em 2s)

export type Line = {text: string; from: number; to: number}; // quadros relativos à cena
export type Scene = {id: SceneId; start: number; dur: number; lines: Line[]; out: 'cut' | 'tear'};
export const TEAR = 12;

export const scenes: Scene[] = (() => {
  let t = 0; const out: Scene[] = [];
  for (const r of RAW) {
    let c = f(r.pre ?? 0.2); const lines: Line[] = [];
    for (const l of r.lines) { const d = f(secs(l)); lines.push({text: l, from: c, to: c + d}); c += d + f(GAP); }
    const dur = c + f(r.post ?? 0.3);
    out.push({id: r.id, start: t, dur, lines, out: r.out ?? 'cut'});
    t += dur;
  }
  return out;
})();
export const TOTAL = scenes.reduce((a, s) => a + s.dur, 0) + TEAR;
