import React from 'react';
// Objetos desenhados em código para o piloto. Esquemáticos de propósito (recorte de papel).
const INK = '#121014';

export const ElectricGuitar: React.FC<{w: number; body?: string}> = ({w, body = '#D2463F'}) => (
  <svg width={w} height={w * 0.36} viewBox="0 0 500 180">
    <rect x="215" y="78" width="250" height="18" rx="3" fill="#5a3a22" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={230 + i * 19} y="78" width="2" height="18" fill="#d8c8a8" />)}
    <path d="M455 70 L495 60 L498 112 L455 104 Z" fill={INK} />
    {[66, 78, 90, 102].map((y) => <circle key={y} cx={470 + (y - 66) * 0.2} cy={y} r="4" fill="#ccc" />)}
    <path d="M20 90 C10 40 60 20 95 40 C120 15 170 30 160 60 L230 70 L230 104 L160 114 C175 150 120 168 95 140 C60 165 5 140 20 90 Z" fill={body} stroke={INK} strokeWidth="4" />
    <path d="M60 70 L150 66 L152 112 L62 112 Z" fill={INK} opacity="0.9" />
    <rect x="80" y="76" width="10" height="30" fill="#ddd" /><rect x="115" y="76" width="10" height="30" fill="#ddd" />
    {[84, 88, 92, 96].map((y) => <line key={y} x1="70" y1={y} x2="498" y2={y - 2} stroke="#eee" strokeWidth="0.8" />)}
  </svg>
);

export const AcousticGuitar: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.38} viewBox="0 0 500 190">
    <rect x="230" y="82" width="230" height="20" fill="#4a2e1a" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={240 + i * 18} y="82" width="2" height="20" fill="#d8c8a8" />)}
    <path d="M455 74 L495 70 L495 116 L455 110 Z" fill="#4a2e1a" />
    <path d="M20 95 C15 35 95 25 130 55 C150 40 210 35 235 70 L235 115 C210 150 150 145 130 132 C95 165 25 160 20 95 Z" fill="#D9A55A" stroke={INK} strokeWidth="4" />
    <circle cx="160" cy="92" r="24" fill={INK} />
    <rect x="70" y="80" width="12" height="26" fill="#4a2e1a" />
    {[86, 90, 94, 98].map((y) => <line key={y} x1="76" y1={y} x2="495" y2={y - 2} stroke="#eee" strokeWidth="0.8" />)}
  </svg>
);

export const Generator: React.FC<{w: number; on: boolean}> = ({w, on}) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 400 300">
    <rect x="30" y="40" width="340" height="230" fill="none" stroke={INK} strokeWidth="14" />
    <rect x="60" y="90" width="280" height="160" rx="12" fill="#D9A92E" stroke={INK} strokeWidth="6" />
    <rect x="90" y="120" width="120" height="70" rx="6" fill="#2a2a2c" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={100 + i * 22} y="130" width="10" height="50" fill="#555" />)}
    <circle cx="275" cy="150" r="30" fill="#f4f1ea" stroke={INK} strokeWidth="5" />
    <line x1="275" y1="150" x2={on ? 295 : 255} y2={on ? 132 : 132} stroke="#D2463F" strokeWidth="5" />
    <circle cx="240" cy="220" r="10" fill={on ? '#3fbf5a' : '#4a1a18'} />
    <circle cx="275" cy="220" r="10" fill={on ? '#555' : '#e8453c'} />
    <rect x="30" y="268" width="40" height="22" fill={INK} /><rect x="330" y="268" width="40" height="22" fill={INK} />
  </svg>
);

export const Microphone: React.FC<{h: number}> = ({h}) => (
  <svg width={h * 0.4} height={h} viewBox="0 0 120 300">
    <rect x="28" y="10" width="64" height="110" rx="32" fill="#bdbab2" stroke={INK} strokeWidth="6" />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1="34" y1={30 + i * 13} x2="86" y2={30 + i * 13} stroke={INK} strokeWidth="2.5" />)}
    <path d="M14 90 C14 160 106 160 106 90" fill="none" stroke={INK} strokeWidth="8" />
    <rect x="54" y="150" width="12" height="110" fill={INK} />
    <rect x="22" y="258" width="76" height="16" rx="6" fill={INK} />
  </svg>
);

// Alfaia (tambor do maracatu) — corpo de madeira com cordas em zigue-zague.
export const Alfaia: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270">
    <ellipse cx="150" cy="45" rx="130" ry="34" fill="#E8DFC9" stroke={INK} strokeWidth="6" />
    <path d="M20 45 L20 215 C20 260 280 260 280 215 L280 45" fill="#8A3B22" stroke={INK} strokeWidth="6" />
    <path d={'M20 70 ' + Array.from({length: 10}).map((_, i) => `L${35 + i * 26} ${i % 2 ? 70 : 215}`).join(' ')} fill="none" stroke="#E8DFC9" strokeWidth="5" />
    <rect x="18" y="62" width="264" height="14" fill="#5a2a18" /><rect x="18" y="208" width="264" height="14" fill="#5a2a18" />
    <line x1="230" y1="10" x2="290" y2="-40" stroke={INK} strokeWidth="8" strokeLinecap="round" />
  </svg>
);

export const Zabumba: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 300 210">
    <ellipse cx="150" cy="105" rx="70" ry="95" fill="#E8DFC9" stroke={INK} strokeWidth="6" />
    <path d="M150 10 L240 10 C290 10 290 200 240 200 L150 200" fill="#2F6FB8" stroke={INK} strokeWidth="6" />
    <ellipse cx="240" cy="105" rx="40" ry="95" fill="none" stroke={INK} strokeWidth="5" />
    <ellipse cx="150" cy="105" rx="70" ry="95" fill="#E8DFC9" stroke={INK} strokeWidth="6" />
  </svg>
);

export const Metronome: React.FC<{h: number; angle: number}> = ({h, angle}) => (
  <svg width={h * 0.7} height={h} viewBox="0 0 210 300">
    <path d="M70 10 L140 10 L200 290 L10 290 Z" fill="#6b3a22" stroke={INK} strokeWidth="6" />
    <path d="M78 40 L132 40 L165 220 L45 220 Z" fill="#E8DFC9" />
    {Array.from({length: 9}).map((_, i) => <line key={i} x1="92" y1={60 + i * 18} x2="118" y2={60 + i * 18} stroke={INK} strokeWidth="2" />)}
    <g transform={`rotate(${angle} 105 230)`}>
      <line x1="105" y1="230" x2="105" y2="35" stroke={INK} strokeWidth="5" />
      <rect x="92" y="90" width="26" height="22" fill="#D2463F" />
    </g>
    <rect x="10" y="240" width="190" height="50" fill="#4a2616" />
  </svg>
);

// Aldeia vista de cima, esquemática: casas em arco aberto em volta do pátio (sem grafismos).
export const VillageRing: React.FC<{size: number; n?: number; p?: number}> = ({size, n = 16, p = 1}) => {
  const c = size / 2, R = size * 0.36;
  return (
    <svg width={size} height={size}>
      <circle cx={c} cy={c} r={R * 0.72} fill="#c9a36b" />
      <circle cx={c} cy={c} r={R * 0.72} fill="none" stroke="#8a6a3c" strokeWidth={3} strokeDasharray="6 10" />
      {Array.from({length: n}).map((_, i) => {
        if (i / n > p) return null;
        const a = Math.PI * 0.62 + (i / (n - 1)) * Math.PI * 1.76;
        const x = c + Math.cos(a) * R, y = c + Math.sin(a) * R;
        return (
          <g key={i}>
            <circle cx={x + 4} cy={y + 6} r={size * 0.04} fill="rgba(0,0,0,0.25)" />
            <circle cx={x} cy={y} r={size * 0.04} fill="#b98a4a" stroke="#5a3a1e" strokeWidth={3} />
            {[0.6, 0.3].map((k) => <circle key={k} cx={x} cy={y} r={size * 0.04 * k} fill="none" stroke="#5a3a1e" strokeWidth={1.5} />)}
          </g>
        );
      })}
    </svg>
  );
};

// Contorno aproximado do Brasil (lon, lat), simplificado à mão.
export const BRAZIL: [number, number][] = [
  [-69.9, 1.7], [-67.0, 2.0], [-64.0, 4.0], [-60.7, 5.2], [-58.0, 4.1], [-56.5, 1.9], [-54.0, 2.2], [-51.6, 4.2],
  [-50.0, 1.7], [-50.0, 0.0], [-48.5, -1.2], [-44.5, -2.5], [-41.5, -2.9], [-38.5, -3.7], [-35.2, -5.4], [-34.8, -7.1],
  [-35.1, -9.0], [-37.0, -11.0], [-38.5, -13.0], [-39.0, -15.5], [-39.3, -17.8], [-40.3, -20.3], [-41.0, -22.0],
  [-43.2, -23.0], [-45.0, -23.6], [-47.0, -24.6], [-48.5, -26.0], [-48.6, -28.5], [-50.0, -30.5], [-51.5, -32.0],
  [-53.4, -33.7], [-55.0, -31.0], [-57.6, -30.2], [-55.7, -28.2], [-53.8, -27.1], [-54.6, -25.6], [-54.3, -24.0],
  [-55.6, -22.6], [-57.9, -22.1], [-58.2, -19.8], [-57.5, -18.2], [-58.4, -16.3], [-60.2, -16.2], [-60.5, -13.8],
  [-62.5, -13.1], [-65.0, -11.8], [-65.4, -10.0], [-67.0, -10.2], [-69.5, -11.0], [-70.6, -9.5], [-72.5, -9.9],
  [-73.9, -7.4], [-73.0, -5.0], [-70.0, -4.2], [-69.4, -1.1],
];
export const CITIES = {
  bh: [-43.94, -19.92] as [number, number],
  recife: [-34.9, -8.05] as [number, number],
  aldeia: [-51.7, -13.4] as [number, number], // região de Pimentel Barbosa (MT), aproximada
};
export const proj = (k: number) => ([lon, lat]: [number, number]): [number, number] => [(lon + 75) * k, (6 - lat) * k];
