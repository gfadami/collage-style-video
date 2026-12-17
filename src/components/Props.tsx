import React from 'react';
// Objetos desenhados em código (substituem fotos no teste). Música: vinil e fita cassete.
export const Vinyl: React.FC<{size: number; label?: string; spin?: number}> = ({size, label = '#D2463F', spin = 0}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{transform: `rotate(${spin}deg)`}}>
    <defs>
      <radialGradient id="vg"><stop offset="0" stopColor="#2a2a2c" /><stop offset="1" stopColor="#0c0c0d" /></radialGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.18" /><stop offset="0.65" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </defs>
    <circle cx="100" cy="100" r="99" fill="url(#vg)" />
    {Array.from({length: 22}).map((_, i) => <circle key={i} cx="100" cy="100" r={36 + i * 2.8} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={0.6} />)}
    <circle cx="100" cy="100" r="99" fill="url(#sheen)" />
    <circle cx="100" cy="100" r="32" fill={label} />
    <text x="100" y="94" textAnchor="middle" fontFamily="Space Mono" fontSize="8" fill="#121014">SIDE A</text>
    <text x="100" y="114" textAnchor="middle" fontFamily="Space Mono" fontSize="6" fill="#121014">33⅓ RPM</text>
    <circle cx="100" cy="100" r="3.5" fill="#E4E1DA" />
  </svg>
);

export const Cassette: React.FC<{w: number; color?: string; title?: string; reel?: number}> = ({w, color = '#E8DFC9', title = 'MIXTAPE 91', reel = 0}) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 250 160">
    <rect x="2" y="2" width="246" height="156" rx="10" fill="#1d1c1f" />
    <rect x="16" y="14" width="218" height="96" rx="6" fill={color} />
    <rect x="16" y="14" width="218" height="22" fill="#D2463F" />
    <text x="26" y="30" fontFamily="Archivo Black" fontSize="14" fill="#121014">{title}</text>
    <rect x="62" y="50" width="126" height="46" rx="20" fill="#2a2a2c" />
    {[90, 160].map((cx) => (
      <g key={cx} transform={`rotate(${reel} ${cx} 73)`}>
        <circle cx={cx} cy="73" r="17" fill="#f4f1ea" />
        {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={cx - 2} y="58" width="4" height="8" fill="#1d1c1f" transform={`rotate(${a} ${cx} 73)`} />)}
        <circle cx={cx} cy="73" r="5" fill="#1d1c1f" />
      </g>
    ))}
    <path d="M60 158 L72 124 L178 124 L190 158 Z" fill="#2b2a2d" />
    {[86, 125, 164].map((x) => <circle key={x} cx={x} cy="143" r="5" fill="#111" />)}
  </svg>
);

// Polaroid: moldura creme com base larga + legenda em mono.
export const Polaroid: React.FC<{w: number; caption?: string; tone?: string; children: React.ReactNode}> = ({w, caption, tone = '#F1EEE6', children}) => (
  <div style={{width: w, padding: w * 0.055, paddingBottom: w * 0.2, background: tone, boxShadow: '4px 8px 14px rgba(0,0,0,0.35)', position: 'relative'}}>
    <div style={{width: '100%', aspectRatio: '1 / 1', overflow: 'hidden', background: '#111'}}>{children}</div>
    {caption && <div style={{position: 'absolute', left: w * 0.06, bottom: w * 0.06, fontFamily: '"Space Mono"', fontSize: w * 0.05, color: '#2a2826'}}>{caption}</div>}
  </div>
);
