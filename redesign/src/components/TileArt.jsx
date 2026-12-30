// Placeholder illustrations. Swap for real screenshots when they exist.
const seq = (n) => Array.from({ length: n }, (_, i) => i);
const box = (x, y, w, h, o = 0.14, rx = 10, key) => <rect key={key ?? `${x}-${y}`} x={x} y={y} width={w} height={h} rx={rx} fill="currentColor" opacity={o} />;
const star = "M0-18 5-6 18-5 8 4 11 17 0 10-11 17-8 4-18-5-5-6Z";
const art = {
  "Storefront": seq(3).map((i) => <g key={i}>{box(50 + i * 108, 50, 88, 150)}{box(78 + i * 108, 92, 32, 82, 0.55)}{box(86 + i * 108, 74, 16, 18, 0.8, 3)}{box(62 + i * 108, 212, 62, 9, 0.35, 4)}</g>),
  "Inventory": seq(5).map((i) => <g key={i}>{box(48, 44 + i * 36, 304, 26)}{box(60, 53 + i * 36, 90, 8, 0.5, 4)}{box(210, 53 + i * 36, [120, 72, 98, 40, 110][i], 8, 0.75, 4)}</g>),
  "Customer accounts": <g>{box(90, 36, 220, 190)}<circle cx="200" cy="94" r="32" fill="currentColor" opacity=".7" />{box(136, 144, 128, 12, 0.55, 6)}{box(154, 166, 92, 8, 0.3, 4)}{box(130, 190, 140, 22, 0.8, 11)}</g>,
  "Founder Console": <g>{seq(3).map((i) => box(48 + i * 104, 40, 96, 50))}{seq(8).map((i) => box(56 + i * 37, 214 - [34, 52, 46, 70, 62, 88, 80, 108][i], 24, [34, 52, 46, 70, 62, 88, 80, 108][i], 0.65, 4, `b${i}`))}</g>,
  "Customer feedback": <g>{box(46, 46, 220, 70, 0.18, 24)}{box(68, 68, 150, 9, 0.6, 4)}{box(68, 88, 110, 9, 0.35, 4)}{box(134, 134, 220, 70, 0.75, 24)}</g>,
  "Reviews": <g>{seq(5).map((i) => <path key={i} d={star} transform={`translate(${96 + i * 52} 96) scale(1.25)`} fill="currentColor" opacity={i < 4 ? 0.85 : 0.25} />)}{box(80, 144, 240, 10, 0.4, 5)}{box(110, 168, 180, 10, 0.25, 5)}</g>,
  "Privacy first": <g fill="none" stroke="currentColor" strokeWidth="9"><path d="M200 34 288 68V132C288 184 248 214 200 232 152 214 112 184 112 132V68Z" opacity=".35" /><rect x="168" y="120" width="64" height="52" rx="8" /><path d="M180 120V102a20 20 0 0 1 40 0v18" /></g>,
  "In pilot": <g fill="none" stroke="currentColor" strokeWidth="3">{[30, 62, 94].map((r) => <circle key={r} cx="200" cy="130" r={r} opacity=".35" />)}<path d="M200 130 276 76" strokeWidth="6" /><circle cx="244" cy="160" r="9" fill="currentColor" /></g>,
  "AI-assisted content": <g>{box(56, 40, 288, 180)}{seq(5).map((i) => box(78, 66 + i * 28, [200, 240, 170, 220, 120][i], 11, 0.45, 5, `l${i}`))}<path d={star} transform="translate(320 46) scale(1.7)" fill="currentColor" /></g>,
  "Publishing": <g>{seq(15).map((i) => box(56 + (i % 5) * 60, 52 + Math.floor(i / 5) * 58, 48, 46, [1, 4, 7, 10, 13].includes(i) ? 0.75 : 0.16, 8, i))}</g>,
  "Automation": <g stroke="currentColor" strokeWidth="5" fill="none"><path d="M90 130H170M230 130 310 70M230 130 310 190" opacity=".4" /><circle cx="72" cy="130" r="24" /><rect x="170" y="100" width="60" height="60" rx="14" fill="currentColor" /><circle cx="326" cy="62" r="20" /><circle cx="326" cy="198" r="20" /></g>
};

export default function TileArt({ name }) {
  return <svg viewBox="0 0 400 300" aria-hidden="true">{art[name]}</svg>;
}
