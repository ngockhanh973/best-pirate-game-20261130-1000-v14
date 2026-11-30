// BRINEGILT panels — HUD, decision cards, ballast, tally, and the two v14 fixes:
// (1) ★ NEW BEST badge in 900-weight sans, (2) footer on an ink pill with a
// 14px gap under the hint line. All small text is bold sans, never thin serif.
import { INK, SERIF, SANS, SANS_BLACK, rr, txt } from './ink.js';

export function panel(g, x, y, w, h) {
  g.fillStyle = INK.parch; rr(g, x, y, w, h, 14); g.fill();
  g.strokeStyle = 'rgba(32,24,15,0.35)'; g.lineWidth = 2; rr(g, x, y, w, h, 14); g.stroke();
}
export function hudShip(g, x, y, gold, hull, crew, cacao, powder) {
  panel(g, x, y, 392, 150);
  txt(g, 'BRINE MERIDIAN', x + 18, y + 40, `700 34px ${SERIF}`, INK.ink);
  txt(g, `GOLD ${gold.toLocaleString('en-US')}`, x + 18, y + 76, `800 24px ${SANS}`, INK.ink);
  const bw = 190, bx = x + 128, by = y + 92;
  txt(g, `HULL ${hull}%`, x + 18, y + 112, `800 22px ${SANS}`, INK.ink);
  g.fillStyle = '#D8C9A3'; rr(g, bx, by, bw, 20, 5); g.fill();
  g.fillStyle = hull > 50 ? INK.teal : INK.blood;
  rr(g, bx, by, Math.max(8, (bw * hull) / 100), 20, 5); g.fill();
  txt(g, `CREW ${crew} · CACAO ${cacao} · POWDER ${powder}`, x + 18, y + 140, `800 20px ${SANS}`, INK.ink);
}
export function hudWind(g, x, y, heel, speed, wind, reload, kills, ports) {
  panel(g, x, y, 368, 150);
  txt(g, `HEEL ${heel}°`, x + 18, y + 40, `700 34px ${SERIF}`, INK.ink);
  txt(g, `SPEED ${speed.toFixed(1)} kn`, x + 18, y + 76, `700 34px ${SERIF}`, INK.ink);
  txt(g, `WIND ${wind}`, x + 18, y + 112, `700 34px ${SERIF}`, INK.ink);
  txt(g, `Reload ${reload}s · Kills ${kills} · Ports ${ports}`, x + 18, y + 140, `700 18px ${SANS}`, '#5A4632');
}
export function pill(g, x, y, w, h, fill, stroke) {
  g.fillStyle = fill; rr(g, x, y, w, h, h / 2); g.fill();
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; rr(g, x, y, w, h, h / 2); g.stroke(); }
}
export function pillText(g, s, cx, cy, font, color) {
  txt(g, s, cx, cy, font, color, 'center', 'middle');
}
// FIX 1 — badge: 900-weight sans, thick even strokes, ink on brass.
// At 300px thumbnails the strokes stay ~1.5px; thin Didone hairlines vanished.
export function newBestBadge(g, cx, y) {
  const label = '★ NEW BEST';
  g.font = `900 30px ${SANS_BLACK}`;
  const w = g.measureText(label).width + 56;
  pill(g, cx - w / 2, y, w, 52, INK.brass);
  g.strokeStyle = INK.ink; g.lineWidth = 2; rr(g, cx - w / 2, y, w, 52, 26); g.stroke();
  txt(g, label, cx, y + 27, `900 30px ${SANS_BLACK}`, INK.ink, 'center', 'middle');
}
// FIX 2 — footer: bold-italic sans on an ink pill, 20px, 14px clear of the hint.
export function hintFooter(g, identity) {
  txt(g, 'WASD HELM · SPACE FIRE · C DUMP', 24, 752, `800 20px ${SANS}`, INK.parch);
  const label = `CHART OF THE SIX PORTS — ${identity}`;
  g.font = `800 20px ${SANS}`;
  const w = g.measureText(label).width + 36;
  g.fillStyle = 'rgba(16,18,14,0.92)'; rr(g, 24, 766, w, 28, 14); g.fill();
  g.strokeStyle = 'rgba(243,228,194,0.45)'; g.lineWidth = 1;
  rr(g, 24, 766, w, 28, 14); g.stroke();
  txt(g, label, 42, 786, `800 italic 20px ${SANS}`, INK.parch);
}
export function ballastBar(g, x, y, w, tonnes, max, heel) {
  panel(g, x, y, w, 38);
  txt(g, `BALLAST ${tonnes}t / ${max}t · HEEL ${heel}°`, x + 18, y + 26, `800 20px ${SANS}`, INK.ink);
  const bw = 300, bx = x + w - bw - 92, by = y + 9;
  g.fillStyle = '#D8C9A3'; rr(g, bx, by, bw, 20, 5); g.fill();
  g.fillStyle = INK.teal; rr(g, bx, by, (bw * tonnes) / max, 20, 5); g.fill();
  txt(g, `${Math.round((tonnes / max) * 100)}%`, x + w - 76, y + 26, `800 20px ${SANS}`, INK.teal);
}
export function pickCard(g, x, y, w, h, c, picked) {
  panel(g, x, y, w, h);
  if (picked) { g.strokeStyle = INK.brass; g.lineWidth = 5; rr(g, x, y, w, h, 14); g.stroke(); }
  txt(g, c.name, x + w / 2, y + 62, `700 40px ${SERIF}`, INK.ink, 'center');
  txt(g, c.gain, x + w / 2, y + 112, `800 30px ${SANS}`, INK.blood, 'center');
  txt(g, c.cost, x + w / 2, y + 152, `800 30px ${SANS}`, INK.ink, 'center');
  g.strokeStyle = 'rgba(32,24,15,0.4)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x + 40, y + 178); g.lineTo(x + w - 40, y + 178); g.stroke();
  c.facts.forEach((f, i) => txt(g, f, x + w / 2, y + 216 + i * 38, `800 24px ${SANS}`, INK.ink, 'center'));
  txt(g, c.key, x + w / 2, y + h - 26, `italic 700 20px ${SERIF}`, '#5A4632', 'center');
  if (picked) {
    pill(g, x + w / 2 - 78, y - 20, 156, 38, INK.brass);
    txt(g, '✓ PICKED', x + w / 2, y - 1, `900 22px ${SANS_BLACK}`, INK.ink, 'center', 'middle');
  }
}
export function ledgerRow(g, x, y, w, label, value) {
  txt(g, label, x, y, `800 26px ${SANS}`, INK.ink);
  txt(g, value, x + w, y, `800 26px ${SANS}`, INK.ink, 'right');
}
export function miniGraph(g, x, y, w, h, title, pts, color, labels) {
  panel(g, x, y, w, h);
  txt(g, title, x + 14, y + 26, `800 18px ${SANS}`, INK.ink);
  const top = y + 34, bot = y + h - 16, lo = Math.min(...pts) - 2, hi = Math.max(...pts) + 2;
  g.strokeStyle = color; g.lineWidth = 3; g.beginPath();
  pts.forEach((v, i) => {
    const px = x + 20 + (i * (w - 40)) / (pts.length - 1);
    const py = bot - ((v - lo) / (hi - lo)) * (bot - top);
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  });
  g.stroke();
  pts.forEach((v, i) => {
    const px = x + 20 + (i * (w - 40)) / (pts.length - 1);
    const py = bot - ((v - lo) / (hi - lo)) * (bot - top);
    g.fillStyle = color; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
    txt(g, String(labels[i]), px, py - 12, `900 18px ${SANS_BLACK}`, color, 'center');
  });
}
