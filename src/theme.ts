// Tokens do estilo "collage-style-video". Fonte única da verdade: espelha o .md.
export const FPS = 24;
export const STEP = 2; // animação "em 2s": 12 poses/s

export const palettes = {
  editorial: {paper: '#E4E1DA', paperDark: '#D3D0C8', ink: '#121014', red: '#D2463F', grey: '#7A7676', accent: '#D2463F'},
  arquivo:   {paper: '#EFEDE8', paperDark: '#DED1BE', ink: '#0B0B0B', red: '#C4492B', grey: '#837E7A', accent: '#E8DFC9'},
  pop:       {paper: '#E6E1D8', paperDark: '#C2B5AC', ink: '#1B1A1C', red: '#E01C16', grey: '#6B726E', accent: '#1F8FD6', sky: '#7AE1F7', mustard: '#D9A92E', leaf: '#3F8F4E'},
  explainer: {paper: '#1F1E20', paperDark: '#171618', ink: '#F2EFE8', red: '#E8453C', grey: '#5A5A5E', accent: '#F5D90A', blue: '#4EA3E8', teal: '#3FB6A8'},
} as const;
export type PaletteName = keyof typeof palettes;
export type Palette = (typeof palettes)[PaletteName];

export const fonts = {
  impact: '"Anton", "Archivo Black", sans-serif',     // manchetes condensadas
  block: '"Archivo Black", sans-serif',              // palavras recortadas
  serifItalic: '"Playfair Display", serif',          // 900 itálico, contraponto
  mono: '"Space Mono", monospace',                   // legendas, datas, fichas
  hand: '"Caveat", cursive',                         // anotações à mão
  label: '"Oswald", sans-serif',                     // rótulos explicativos (caixa alta + tracking)
  body: '"Inter", sans-serif',
};
