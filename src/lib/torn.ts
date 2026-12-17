import {rrange} from './random';
// Gera o contorno de um retângulo "rasgado à mão" como path SVG.
// jag = amplitude dos dentes (px); density = dentes por 100px.
export const tornRectPath = (
  w: number, h: number, seed: string,
  opts: {jag?: number; density?: number; edges?: ('t'|'r'|'b'|'l')[]} = {},
) => {
  const jag = opts.jag ?? 6, density = opts.density ?? 9;
  const edges = opts.edges ?? ['t', 'r', 'b', 'l'];
  const pts: [number, number][] = [];
  const side = (x0: number, y0: number, x1: number, y1: number, key: 't'|'r'|'b'|'l') => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(2, Math.round((len / 100) * density));
    const nx = -(y1 - y0) / len, ny = (x1 - x0) / len; // normal
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const torn = edges.includes(key);
      // dois níveis de ruído: ondulação larga + dente fino
      const d = torn ? rrange(`${seed}${key}${i}`, -jag, jag) * 0.7 + Math.sin(t * 7 + rrange(seed + key, 0, 6)) * jag * 0.5 : 0;
      pts.push([x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d]);
    }
  };
  side(0, 0, w, 0, 't'); side(w, 0, w, h, 'r'); side(w, h, 0, h, 'b'); side(0, h, 0, 0, 'l');
  return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
};
