// TIDEWRAKE v14 — BRINEGILT. A salt-chart pirate game: helm, pick 1 of 3 at port,
// dump cargo to level the guns, take the prize, count the tally.
// Canon: gold 1240 -> 1060 -> 2460 -> 2860; heel 14 -> 20 -> 9; hull 100 -> 31.
import { INK, SERIF, SANS, drawSea, drawSun, drawIsle, drawShip, drawSloop,
  drawCompass, drawChart, PORTS } from './ink.js';
import { hudShip, hudWind, pill, pillText, newBestBadge, hintFooter, ballastBar,
  pickCard, ledgerRow, miniGraph, panel } from './panels.js';

const W = 1280, H = 800, cv = document.getElementById('sea'), g = cv.getContext('2d');
const IDENTITY = 'BRINEGILT';
const S = {
  mode: 'sail', gold: 1240, heel: 14, speed: 9.2, wind: 'NW 14 kt', reload: 3.6,
  hull: 100, crew: 24, cacao: 12, powder: 8, ballast: 44, kills: 0, ports: '1/6',
  picked: 1, fired: false, dumped: false,
};
const CARDS = [
  { name: 'CACAO', gain: '+12 crates', cost: '−180g',
    facts: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    key: 'Press 1 to select · ENTER to buy' },
  { name: 'POWDER', gain: '+8 kegs', cost: '−140g',
    facts: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    key: 'Press 2 to select · ENTER to buy' },
  { name: 'CREW', gain: '+6 hands', cost: '−200g',
    facts: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    key: 'Press 3 to select · ENTER to buy' },
];
function baseScene() {
  drawSea(g, W, H); drawSun(g, 500, 52);
  drawIsle(g, 478, 138, 150, 'GULLREST'); drawIsle(g, 110, 268, 150, 'MARROW CAY');
  drawIsle(g, 795, 195, 150, 'SALTPIRE'); drawIsle(g, 110, 590, 150, 'COPPERLAW REACH');
  drawIsle(g, 480, 665, 170, 'WRECKBELL SOUND');
}
function arcTo(x0, y0, cx, cy, x1, y1, color, dash) {
  g.strokeStyle = color; g.lineWidth = 5; g.setLineDash(dash || []);
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
  g.setLineDash([]);
}
function shotSail() {
  baseScene();
  hudShip(g, 24, 16, S.gold, S.hull, S.crew, S.cacao, S.powder);
  hudWind(g, 888, 16, S.heel, S.speed, S.wind, S.reload, S.kills, S.ports);
  drawShip(g, 400, 390, 1, S.heel); drawSloop(g, 1025, 235, 1);
  g.fillStyle = INK.parch;
  g.font = `700 20px ${SANS}`; g.textAlign = 'center';
  g.fillText('CRIMSON SLOOP', 1025, 320);
  pill(g, 140, 195, 340, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ARC BENDS WITH HEEL — MISS', 310, 216, `800 20px ${SANS}`, INK.parch);
  arcTo(468, 372, 620, 300, 640, 158, INK.blood, [14, 10]);
  g.strokeStyle = INK.blood; g.lineWidth = 5;
  g.beginPath(); g.arc(640, 158, 22, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(628, 146); g.lineTo(652, 170); g.moveTo(652, 146); g.lineTo(628, 170); g.stroke();
  g.strokeStyle = INK.parch; g.lineWidth = 4; g.setLineDash([10, 8]);
  g.beginPath(); g.moveTo(480, 420); g.lineTo(560, 420); g.stroke(); g.setLineDash([]);
  g.fillStyle = INK.parch;
  g.beginPath(); g.moveTo(560, 410); g.lineTo(578, 420); g.lineTo(560, 430); g.closePath(); g.fill();
  pill(g, 775, 448, 230, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ENEMY 2.1 nm', 890, 469, `800 20px ${SANS}`, INK.parch);
  g.font = `700 20px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'left';
  g.fillText('BRINE MERIDIAN', 330, 545);
  drawCompass(g, 1108, 425, S.wind.startsWith('W') ? 'W' : 'NW');
  drawChart(g, 872, 508, 384, 196, PORTS, ['COPPERLAW', 'GULLREST', 'SALTPIRE']);
  ballastBar(g, 470, 745, 500, S.ballast, 120, S.heel);
  hintFooter(g, IDENTITY);
}
function shotPort() {
  baseScene(); drawSloop(g, 1035, 78, 0.55);
  g.font = `700 20px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('CRIMSON SLOOP', 1035, 152);
  pill(g, 905, 168, 210, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ENEMY 4.5 nm', 1010, 189, `800 20px ${SANS}`, INK.parch);
  g.fillStyle = INK.parch; g.textAlign = 'center';
  g.font = `700 56px ${SERIF}`; g.fillText('COPPERLAW REACH', 640, 66);
  g.font = `italic 700 22px ${SERIF}`; g.fillStyle = INK.brass;
  g.fillText('Cheap cacao here — load deep, sell far.', 640, 100);
  g.font = `800 30px ${SANS}`; g.fillStyle = INK.brass;
  g.fillText('PICK 1 OF 3 — GOLD 1,240', 640, 140);
  CARDS.forEach((c, i) => pickCard(g, 120 + i * 375, 180, 290, 360, c, S.picked === i + 1));
  panel(g, 330, 585, 620, 64);
  g.fillStyle = INK.ink; g.textAlign = 'center';
  g.font = `700 30px ${SERIF}`; g.fillText('HEEL 14° → 20°', 640, 614);
  g.font = `800 20px ${SANS}`; g.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 642);
  ballastBar(g, 330, 662, 620, 44, 120, 14);
  pill(g, 560, 714, 160, 48, INK.brass);
  pillText(g, 'SAIL ON', 640, 738, `700 28px ${SERIF}`, INK.ink);
  drawShip(g, 200, 650, 0.5, 14);
  g.font = `700 18px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('BRINE MERIDIAN', 200, 728);
  drawIsle(g, 1060, 575, 150, 'SALTPIRE');
  hintFooter(g, IDENTITY);
}
function shotBattle() {
  baseScene();
  hudShip(g, 24, 16, S.gold, S.hull, S.crew, S.cacao, S.powder);
  hudWind(g, 888, 16, S.heel, S.speed, S.wind, S.reload, S.kills, S.ports);
  drawShip(g, 400, 390, 1, S.heel); drawSloop(g, 1025, 235, 1);
  g.font = `700 20px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('CRIMSON SLOOP', 1025, 320);
  panel(g, 410, 165, 460, 64);
  g.fillStyle = INK.blood; rr2(410, 165, 460, 64);
  g.fillStyle = INK.parch; g.textAlign = 'center';
  g.font = `700 30px ${SERIF}`; g.fillText('DUMP CARGO TO LEVEL GUNS', 640, 192);
  g.font = `800 18px ${SANS}`; g.fillText('HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt', 640, 220);
  pill(g, 200, 235, 330, 44, INK.blood);
  pillText(g, 'BEFORE — HEEL 20° · WIDE', 365, 257, `800 20px ${SANS}`, INK.parch);
  arcTo(468, 372, 620, 300, 800, 255, INK.blood, [14, 10]);
  g.strokeStyle = INK.parch; g.lineWidth = 3;
  for (const r of [40, 75, 110]) { g.beginPath(); g.arc(880, 320, r, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = INK.parch; g.beginPath(); g.arc(880, 320, 6, 0, Math.PI * 2); g.fill();
  arcTo(468, 420, 680, 430, 880, 320, INK.brass, []);
  g.fillStyle = INK.blood; g.font = `900 34px ${SANS}`; g.textAlign = 'left';
  g.fillText('−69', 150, 375); g.fillText('−29', 660, 365);
  pill(g, 760, 545, 140, 44, INK.blood);
  pillText(g, '−29 ×2', 830, 567, `900 24px ${SANS}`, INK.parch);
  pill(g, 775, 448, 230, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ENEMY HULL 42%', 890, 469, `800 20px ${SANS}`, INK.parch);
  pill(g, 360, 505, 430, 44, INK.brass);
  pillText(g, 'AFTER DUMP — HEEL 9° · ON TARGET', 575, 527, `800 20px ${SANS}`, INK.ink);
  g.fillStyle = INK.parch; g.font = `700 20px ${SANS}`; g.textAlign = 'left';
  g.fillText('BRINE MERIDIAN', 240, 555);
  for (let i = 0; i < 6; i++) {
    const cx = 263 + i * 75, cy = 628;
    g.strokeStyle = 'rgba(243,228,194,0.8)'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(cx, cy + 32, 40, 10, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#6B4423'; g.fillRect(cx - 28, cy - 28, 56, 56);
    g.strokeStyle = '#3A2415'; g.lineWidth = 3; g.strokeRect(cx - 28, cy - 28, 56, 56);
    g.beginPath(); g.moveTo(cx - 28, cy - 28); g.lineTo(cx + 28, cy + 28);
    g.moveTo(cx + 28, cy - 28); g.lineTo(cx - 28, cy + 28); g.stroke();
  }
  g.fillStyle = INK.parch; g.font = `800 22px ${SANS}`; g.textAlign = 'center';
  g.fillText('— 6 CRATES OVERBOARD', 463, 700);
  pill(g, 40, 692, 330, 44, INK.brass);
  pillText(g, 'STRUCK — PRIZE +1,400g', 205, 714, `italic 700 24px ${SERIF}`, INK.ink);
  drawCompass(g, 1108, 425, 'W');
  drawChart(g, 872, 508, 384, 196, PORTS, ['COPPERLAW', 'GULLREST', 'SALTPIRE']);
  ballastBar(g, 470, 745, 500, S.ballast, 120, S.heel);
  hintFooter(g, IDENTITY);
}
function rr2(x, y, w, h) { g.fillStyle = INK.blood; g.beginPath(); g.roundRect(x, y, w, h, 12); g.fill(); }
function shotTally() {
  baseScene();
  panel(g, 90, 35, 1100, 700);
  g.fillStyle = INK.ink; g.textAlign = 'center';
  g.font = `700 54px ${SERIF}`; g.fillText('THE TALLY', 640, 102);
  g.font = `700 44px ${SERIF}`; g.fillStyle = '#A66A12'; g.fillText('GOLD 2,860', 640, 152);
  newBestBadge(g, 640, 170);
  g.fillStyle = INK.ink; g.textAlign = 'left';
  g.font = `700 30px ${SERIF}`; g.fillText('THE VOYAGE', 140, 252);
  drawChart(g, 140, 266, 380, 170, PORTS, ['COPPERLAW', 'GULLREST', 'SALTPIRE']);
  g.font = `italic 700 20px ${SERIF}`; g.fillStyle = '#5A4632';
  g.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, 456);
  miniGraph(g, 140, 478, 180, 108, 'HEEL °', [14, 20, 9], INK.blood, [14, 20, 9]);
  miniGraph(g, 340, 478, 180, 108, 'WIND kt', [14, 14, 18], INK.teal, [14, 14, 18]);
  g.fillStyle = INK.ink; g.font = `700 30px ${SERIF}`;
  g.fillText('LEDGER', 590, 252);
  const rows = [['START GOLD', '1,240'], ['PORT: CACAO', '−180'], ['PRIZE', '+1,400'],
    ['CARGO SOLD 18 crates', '+640'], ['CREW WAGES 24 hands', '−240']];
  rows.forEach((r, i) => ledgerRow(g, 590, 296 + i * 36, 480, r[0], r[1]));
  g.strokeStyle = INK.ink; g.lineWidth = 2;
  g.beginPath(); g.moveTo(590, 462); g.lineTo(1070, 462); g.stroke();
  g.font = `700 34px ${SERIF}`; g.fillText('FINAL GOLD', 590, 500);
  g.textAlign = 'right'; g.fillText('2,860', 1070, 500); g.textAlign = 'left';
  g.font = `800 20px ${SANS}`;
  g.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18 · PROFIT 2,040g', 590, 532);
  g.font = `700 28px ${SERIF}`; g.fillText('NEXT VOYAGE — PICK 1 OF 3', 590, 580);
  g.font = `800 24px ${SANS}`;
  ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD']
    .forEach((t, i) => g.fillText(t, 590, 618 + i * 38));
  hintFooter(g, IDENTITY);
}
function render() {
  g.clearRect(0, 0, W, H);
  if (S.mode === 'port') shotPort();
  else if (S.mode === 'battle') shotBattle();
  else if (S.mode === 'tally') shotTally();
  else shotSail();
  window.__shotReady = true;
}
function buy() {
  if (S.picked === 1) { S.gold = 1060; S.cacao = 24; S.heel = 20; S.speed = 7.8; }
  if (S.picked === 2) { S.gold = 1100; S.powder = 16; S.reload = 1.6; S.heel = 17; }
  if (S.picked === 3) { S.gold = 1040; S.crew = 30; S.reload = 2.6; S.speed = 9.8; }
  S.mode = 'battle'; S.wind = 'W 18 kt'; S.reload = 4.1;
}
function dump() {
  S.dumped = true; S.cacao = 18; S.powder = 6; S.heel = 9; S.speed = 8.4;
  S.ballast = 60; S.gold = 2460; S.hull = 31; S.kills = 1; S.ports = '2/6';
}
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === ' ') e.preventDefault();
  if (S.mode === 'sail') {
    if (k === 'a') S.heel = Math.max(9, S.heel - 2);
    if (k === 'd') S.heel = Math.min(20, S.heel + 2);
    if (k === ' ') S.fired = true;
    if (k === 'enter') S.mode = 'port';
  } else if (S.mode === 'port') {
    if (k === '1' || k === '2' || k === '3') S.picked = Number(k);
    if (k === 'enter') buy();
  } else if (S.mode === 'battle') {
    if (k === ' ') S.fired = true;
    if (k === 'c') dump();
    if (k === 'enter' && S.dumped) S.mode = 'tally';
  } else if (S.mode === 'tally' && k === 'enter') {
    Object.assign(S, { mode: 'sail', gold: 2860, heel: 14, speed: 9.2, wind: 'NW 14 kt',
      reload: 3.6, hull: 100, cacao: 18, powder: 6, ballast: 44, kills: 1,
      ports: '2/6', picked: 1, fired: false, dumped: false });
  }
  render();
});
cv.addEventListener('click', (e) => {
  const r = cv.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
  if (S.mode === 'port') {
    CARDS.forEach((c, i) => { if (x > 120 + i * 375 && x < 410 + i * 375 && y > 180 && y < 540) S.picked = i + 1; });
    if (x > 560 && x < 720 && y > 714 && y < 762) buy();
  }
  render();
});
window.render_game_to_text = () => JSON.stringify({ mode: S.mode, gold: S.gold, heel: S.heel,
  speed: S.speed, wind: S.wind, hull: S.hull, crew: S.crew, cacao: S.cacao, powder: S.powder,
  ballast: S.ballast, kills: S.kills, ports: S.ports, picked: S.picked, fired: S.fired,
  dumped: S.dumped, reload: S.reload });
window.advanceTime = (ms) => { render(); };
function applyShot(n) {
  if (n === 2) { S.mode = 'port'; S.picked = 1; }
  else if (n === 3) { Object.assign(S, { mode: 'battle', gold: 2460, heel: 9, speed: 8.4,
    wind: 'W 18 kt', reload: 4.1, hull: 31, cacao: 18, powder: 6, ballast: 60, kills: 1,
    ports: '2/6', fired: true, dumped: true }); }
  else if (n === 4) { Object.assign(S, { mode: 'tally', gold: 2860 }); }
  else { S.mode = 'sail'; S.fired = true; }
}
const q = new URLSearchParams(location.search);
const shot = Number(q.get('shot') || 0);
if (shot >= 1 && shot <= 4) applyShot(shot);
render();
