// BRINEGILT ink — tokens + charted-sea drawing helpers for TIDEWRAKE v14.
// Everything here draws; game state lives in tidewrake.js, panels in panels.js.
export const INK = {
  seaDeep: '#0C2833', seaMid: '#155263', duskA: '#A63A22', duskB: '#6E2418',
  brass: '#E9A93C', parch: '#F3E4C2', ink: '#20180F', blood: '#C0392B',
  foam: '#D8E8E4', teal: '#2E7D6B', sand: '#D9BE8C', white: '#FFFFFF',
};
export const SERIF = "Georgia, 'Times New Roman', serif";
export const SANS = "Arial, Helvetica, sans-serif";
export const SANS_BLACK = "'Arial Black', Arial, Helvetica, sans-serif";

export function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
export function txt(g, s, x, y, font, color, align = 'left', base = 'alphabetic') {
  g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = base;
  g.fillText(s, x, y);
}
// Dusk band + teal sea + chart grid + wave dashes + depth rings.
export function drawSea(g, W, H) {
  const sky = g.createLinearGradient(0, 0, 0, 104);
  sky.addColorStop(0, INK.duskA); sky.addColorStop(1, INK.duskB);
  g.fillStyle = sky; g.fillRect(0, 0, W, 104);
  const sea = g.createLinearGradient(0, 104, 0, H);
  sea.addColorStop(0, INK.seaMid); sea.addColorStop(1, INK.seaDeep);
  g.fillStyle = sea; g.fillRect(0, 104, W, H - 104);
  g.strokeStyle = 'rgba(216,232,228,0.10)'; g.lineWidth = 1;
  for (let x = 40; x < W; x += 80) { g.beginPath(); g.moveTo(x, 104); g.lineTo(x, H); g.stroke(); }
  for (let y = 140; y < H; y += 72) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = 'rgba(216,232,228,0.28)';
  const waves = [[120, 300, 90], [700, 210, 120], [980, 470, 100], [240, 620, 130], [880, 660, 110], [420, 180, 70], [1080, 300, 80]];
  for (const [x, y, w] of waves) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); }
  g.strokeStyle = 'rgba(233,169,60,0.16)'; g.lineWidth = 2;
  for (const r of [150, 260, 380]) { g.beginPath(); g.ellipse(640, 430, r * 1.7, r, 0, 0, Math.PI * 2); g.stroke(); }
}
export function drawSun(g, x, y) {
  g.fillStyle = 'rgba(233,169,60,0.25)';
  g.beginPath(); g.arc(x, y, 58, 0, Math.PI * 2); g.fill();
  g.fillStyle = INK.brass; g.beginPath(); g.arc(x, y, 40, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#F6D98A'; g.beginPath(); g.arc(x, y, 28, 0, Math.PI * 2); g.fill();
}
export function drawIsle(g, x, y, w, label) {
  g.fillStyle = INK.sand;
  g.beginPath(); g.ellipse(x, y, w / 2, 26, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#8A6B3A';
  g.beginPath(); g.arc(x - w / 5, y - 2, 4, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(x + w / 5, y + 2, 4, 0, Math.PI * 2); g.fill();
  txt(g, label, x, y + 52, `700 19px ${SANS}`, INK.parch, 'center');
}
// Player brig, heeled by heelDeg. Sails brass, hull dark wood, red flag.
export function drawShip(g, x, y, s, heelDeg) {
  g.save(); g.translate(x, y); g.rotate((heelDeg * Math.PI) / 180); g.scale(s, s);
  g.fillStyle = '#3A2415';
  g.beginPath(); g.moveTo(-95, 8); g.lineTo(95, 8); g.lineTo(78, 42); g.lineTo(-78, 42); g.closePath(); g.fill();
  g.fillStyle = INK.brass;
  for (const px of [-62, -18, 28, 66]) { g.beginPath(); g.arc(px, 26, 6, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#2A1A0C'; g.fillRect(-4, -118, 7, 128);
  g.fillStyle = '#F0C65E';
  g.fillRect(-78, -112, 62, 48); g.fillRect(-78, -58, 62, 44);
  g.fillRect(8, -102, 56, 42); g.fillRect(8, -54, 56, 40);
  g.strokeStyle = '#8A6B3A'; g.lineWidth = 2;
  g.strokeRect(-78, -112, 62, 48); g.strokeRect(8, -102, 56, 42);
  g.fillStyle = INK.blood;
  g.beginPath(); g.moveTo(3, -118); g.lineTo(30, -109); g.lineTo(3, -100); g.closePath(); g.fill();
  g.restore();
}
// Enemy lateen sloop: single red triangular sail on the horizon.
export function drawSloop(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#3A2415';
  g.beginPath(); g.moveTo(-62, 20); g.lineTo(62, 20); g.lineTo(48, 40); g.lineTo(-48, 40); g.closePath(); g.fill();
  g.fillStyle = INK.blood;
  g.beginPath(); g.moveTo(0, -108); g.lineTo(58, 20); g.lineTo(-58, 20); g.closePath(); g.fill();
  g.fillStyle = '#8A2A1E';
  g.beginPath(); g.moveTo(0, -108); g.lineTo(58, 20); g.lineTo(0, 20); g.closePath(); g.fill();
  g.fillStyle = '#2A1A0C'; g.fillRect(-3, -108, 6, 128);
  g.restore();
}
export function drawCompass(g, x, y, wind) {
  g.fillStyle = 'rgba(12,40,51,0.85)';
  g.beginPath(); g.arc(x, y, 54, 0, Math.PI * 2); g.fill();
  g.strokeStyle = INK.parch; g.lineWidth = 3;
  g.beginPath(); g.arc(x, y, 54, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(243,228,194,0.5)'; g.lineWidth = 1;
  g.beginPath(); g.arc(x, y, 38, 0, Math.PI * 2); g.stroke();
  txt(g, 'N', x, y - 62, `700 20px ${SANS}`, INK.parch, 'center');
  txt(g, 'S', x, y + 76, `700 20px ${SANS}`, INK.parch, 'center');
  txt(g, 'W', x - 68, y + 7, `700 20px ${SANS}`, INK.parch, 'center');
  txt(g, 'E', x + 68, y + 7, `700 20px ${SANS}`, INK.parch, 'center');
  const a = wind === 'W' ? Math.PI : -Math.PI / 4;
  g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = INK.brass;
  g.beginPath(); g.moveTo(0, -32); g.lineTo(9, 6); g.lineTo(-9, 6); g.closePath(); g.fill();
  g.restore();
  g.fillStyle = INK.parch; g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
}
// Six-port chart. Route Copperlaw -> Gullrest -> Saltpire in brass.
// Labels are clamped inside the panel; compact shrinks type for small charts.
export function drawChart(g, x, y, w, h, ports, route, compact = false) {
  g.fillStyle = 'rgba(12,40,51,0.92)'; rr(g, x, y, w, h, 12); g.fill();
  g.strokeStyle = INK.blood; g.lineWidth = 2; rr(g, x, y, w, h, 12); g.stroke();
  txt(g, 'CHART — 6 PORTS', x + 16, y + (compact ? 26 : 30), `700 ${compact ? 16 : 20}px ${SANS}`, INK.brass);
  const pts = {};
  for (const p of ports) pts[p.name] = [x + p.fx * w, y + p.fy * h];
  g.strokeStyle = INK.brass; g.lineWidth = 3; g.beginPath();
  route.forEach((n, i) => { const [px, py] = pts[n]; i ? g.lineTo(px, py) : g.moveTo(px, py); });
  g.stroke();
  for (const p of ports) {
    const [px, py] = pts[p.name];
    g.fillStyle = p.done ? INK.brass : INK.parch;
    g.beginPath(); g.arc(px, py, p.done ? 8 : 6, 0, Math.PI * 2); g.fill();
    const lx = Math.min(Math.max(px, x + 52), x + w - 52);
    txt(g, p.name, lx, py + (p.above ? -14 : 24), `700 ${compact ? 14 : 16}px ${SANS}`, INK.parch, 'center');
  }
}
export const PORTS = [
  { name: 'MARROW', fx: 0.14, fy: 0.52, above: true, done: false },
  { name: 'GULLREST', fx: 0.52, fy: 0.32, above: true, done: true },
  { name: 'SALTPIRE', fx: 0.90, fy: 0.32, above: true, done: true },
  { name: 'COPPERLAW', fx: 0.10, fy: 0.82, above: false, done: true },
  { name: 'WRECKBELL', fx: 0.52, fy: 0.82, above: false, done: false },
  { name: 'BLACKTIDE', fx: 0.90, fy: 0.82, above: false, done: false },
];
