// TIDEWRAKE v14 — the four staged shots. Each draws one 1280x800 frame from
// the shared canon state S; the live game reuses the same four scenes.
import { INK, SERIF, SANS, txt, drawSea, drawSun, drawIsle, drawShip, drawSloop,
  drawCompass, drawChart, PORTS } from './ink.js';
import { hudShip, hudWind, pill, pillText, newBestBadge, hintFooter, ballastBar,
  pickCard, ledgerRow, miniGraph, panel } from './panels.js';

const IDENTITY = 'BRINEGILT';
function arcTo(g, x0, y0, cx, cy, x1, y1, color, dash) {
  g.strokeStyle = color; g.lineWidth = 5; g.setLineDash(dash || []);
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
  g.setLineDash([]);
}
function baseScene(g, scene = 'sea') {
  drawSea(g, 1280, 800);
  if (scene === 'port') {
    drawSun(g, 200, 52);
    drawIsle(g, 110, 590, 150, 'COPPERLAW REACH');
    drawIsle(g, 1060, 575, 150, 'SALTPIRE');
    return;
  }
  drawSun(g, 500, 52);
  drawIsle(g, 478, 138, 150, 'GULLREST'); drawIsle(g, 110, 268, 150, 'MARROW CAY');
  drawIsle(g, 795, 195, 150, 'SALTPIRE'); drawIsle(g, 110, 590, 150, 'COPPERLAW REACH');
  if (scene !== 'battle') drawIsle(g, 480, 665, 170, 'WRECKBELL SOUND');
}
function seaBattle(g, S) {
  baseScene(g, S.mode === 'battle' ? 'battle' : 'sea');
  hudShip(g, 24, 16, S.gold, S.hull, S.crew, S.cacao, S.powder);
  hudWind(g, 888, 16, S.heel, S.speed, S.wind, S.reload, S.kills, S.ports);
  drawShip(g, 400, 390, 1, S.heel); drawSloop(g, 1065, 265, 1);
  g.font = `700 20px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('CRIMSON SLOOP', 1065, 335);
}
export function shotSail(g, S) {
  seaBattle(g, S);
  pill(g, 140, 195, 340, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ARC BENDS WITH HEEL — MISS', 310, 216, `800 20px ${SANS}`, INK.parch);
  arcTo(g, 468, 372, 620, 300, 640, 158, INK.blood, [14, 10]);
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
  ballastBar(g, 470, 740, 500, S.ballast, 120, S.heel);
  hintFooter(g, IDENTITY);
}
export function shotPort(g, S, CARDS) {
  baseScene(g, 'port'); drawSloop(g, 1060, 70, 0.5);
  g.font = `700 20px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('CRIMSON SLOOP', 1060, 122);
  pill(g, 900, 132, 210, 36, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ENEMY 4.5 nm', 1005, 150, `800 20px ${SANS}`, INK.parch);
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
  ballastBar(g, 330, 660, 620, 44, 120, 14);
  pill(g, 560, 726, 160, 48, INK.brass);
  pillText(g, 'SAIL ON', 640, 750, `700 28px ${SERIF}`, INK.ink);
  drawShip(g, 250, 660, 0.5, 14);
  g.font = `700 18px ${SANS}`; g.fillStyle = INK.parch; g.textAlign = 'center';
  g.fillText('BRINE MERIDIAN', 250, 700);
  hintFooter(g, IDENTITY);
}
export function shotBattle(g, S) {
  seaBattle(g, S);
  g.fillStyle = INK.blood;
  g.beginPath(); g.roundRect(410, 165, 460, 64, 12); g.fill();
  g.fillStyle = INK.parch; g.textAlign = 'center';
  g.font = `700 30px ${SERIF}`; g.fillText('DUMP CARGO TO LEVEL GUNS', 640, 192);
  g.font = `800 17px ${SANS}`; g.fillText('HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt', 640, 220);
  pill(g, 200, 235, 330, 44, INK.blood);
  pillText(g, 'BEFORE — HEEL 20° · WIDE', 365, 257, `800 20px ${SANS}`, INK.parch);
  arcTo(g, 468, 372, 620, 300, 800, 255, INK.blood, [14, 10]);
  g.strokeStyle = INK.parch; g.lineWidth = 3;
  for (const r of [40, 75, 110]) { g.beginPath(); g.arc(880, 320, r, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = INK.parch; g.beginPath(); g.arc(880, 320, 6, 0, Math.PI * 2); g.fill();
  arcTo(g, 468, 420, 680, 430, 880, 320, INK.brass, []);
  // SALTPIRE label redrawn last so the target rings never bury it.
  txt(g, 'SALTPIRE', 795, 247, `700 19px ${SANS}`, INK.parch, 'center');
  g.fillStyle = INK.blood; g.font = `900 34px ${SANS}`; g.textAlign = 'left';
  g.fillText('−69', 150, 375); g.fillText('−29', 660, 365);
  pill(g, 720, 545, 140, 44, INK.blood);
  pillText(g, '−29 ×2', 790, 567, `900 24px ${SANS}`, INK.parch);
  pill(g, 775, 448, 230, 42, 'rgba(12,40,51,0.9)', INK.brass);
  pillText(g, 'ENEMY HULL 42%', 890, 469, `800 20px ${SANS}`, INK.parch);
  pill(g, 360, 505, 430, 44, INK.brass);
  pillText(g, 'AFTER DUMP — HEEL 9° · ON TARGET', 575, 527, `800 20px ${SANS}`, INK.ink);
  g.fillStyle = INK.parch; g.font = `700 20px ${SANS}`; g.textAlign = 'left';
  g.fillText('BRINE MERIDIAN', 240, 555);
  for (let i = 0; i < 6; i++) {
    const cx = 263 + i * 75, cy = 612;
    g.strokeStyle = 'rgba(243,228,194,0.8)'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(cx, cy + 32, 40, 10, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#6B4423'; g.fillRect(cx - 28, cy - 28, 56, 56);
    g.strokeStyle = '#3A2415'; g.lineWidth = 3; g.strokeRect(cx - 28, cy - 28, 56, 56);
    g.beginPath(); g.moveTo(cx - 28, cy - 28); g.lineTo(cx + 28, cy + 28);
    g.moveTo(cx + 28, cy - 28); g.lineTo(cx - 28, cy + 28); g.stroke();
  }
  g.fillStyle = INK.parch; g.font = `800 22px ${SANS}`; g.textAlign = 'center';
  g.fillText('— 6 CRATES OVERBOARD', 463, 684);
  pill(g, 40, 692, 330, 44, INK.brass);
  pillText(g, 'STRUCK — PRIZE +1,400g', 205, 714, `italic 700 24px ${SERIF}`, INK.ink);
  drawCompass(g, 1108, 425, 'W');
  drawChart(g, 872, 508, 384, 196, PORTS, ['COPPERLAW', 'GULLREST', 'SALTPIRE']);
  ballastBar(g, 470, 740, 500, S.ballast, 120, S.heel);
  hintFooter(g, IDENTITY);
}
export function shotTally(g) {
  baseScene(g);
  panel(g, 90, 35, 1100, 700);
  g.fillStyle = INK.ink; g.textAlign = 'center';
  g.font = `700 54px ${SERIF}`; g.fillText('THE TALLY', 640, 102);
  g.font = `700 44px ${SERIF}`; g.fillStyle = '#A66A12'; g.fillText('GOLD 2,860', 640, 152);
  newBestBadge(g, 640, 170);
  g.fillStyle = INK.ink; g.textAlign = 'left';
  g.font = `700 30px ${SERIF}`; g.fillText('THE VOYAGE', 140, 252);
  drawChart(g, 140, 266, 380, 170, PORTS, ['COPPERLAW', 'GULLREST', 'SALTPIRE'], true);
  g.font = `italic 700 20px ${SERIF}`; g.fillStyle = '#5A4632'; g.textAlign = 'left';
  g.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, 456);
  miniGraph(g, 140, 478, 180, 108, 'HEEL °', [14, 20, 9], INK.blood, [14, 20, 9]);
  miniGraph(g, 340, 478, 180, 108, 'WIND kt', [14, 14, 18], INK.teal, [14, 14, 18]);
  g.fillStyle = INK.ink; g.font = `700 30px ${SERIF}`; g.textAlign = 'left';
  g.fillText('LEDGER', 590, 252);
  const rows = [['START GOLD', '1,240'], ['PORT: CACAO', '−180'], ['PRIZE', '+1,400'],
    ['CARGO SOLD 18 crates', '+640'], ['CREW WAGES 24 hands', '−240']];
  rows.forEach((r, i) => ledgerRow(g, 590, 296 + i * 36, 480, r[0], r[1]));
  g.strokeStyle = INK.ink; g.lineWidth = 2;
  g.beginPath(); g.moveTo(590, 462); g.lineTo(1070, 462); g.stroke();
  g.font = `700 34px ${SERIF}`; g.textAlign = 'left'; g.fillText('FINAL GOLD', 590, 500);
  g.textAlign = 'right'; g.fillText('2,860', 1070, 500); g.textAlign = 'left';
  g.font = `800 18px ${SANS}`;
  g.fillText('HULL 31% · HEEL 20°→9° · WIND NW14→W18 · PROFIT 2,040g', 590, 532);
  g.font = `700 28px ${SERIF}`; g.fillText('NEXT VOYAGE — PICK 1 OF 3', 590, 580);
  g.font = `800 24px ${SANS}`;
  ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD']
    .forEach((t, i) => g.fillText(t, 590, 618 + i * 38));
  hintFooter(g, IDENTITY);
}
