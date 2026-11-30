// TIDEWRAKE v14 — BRINEGILT. State machine + input + text state.
// Canon: gold 1240 -> 1060 -> 2460 -> 2860; heel 14 -> 20 -> 9; hull 100 -> 31.
// Scenes live in shots.js; drawing helpers in ink.js / panels.js.
import { shotSail, shotPort, shotBattle, shotTally } from './shots.js';

const W = 1280, H = 800, cv = document.getElementById('sea'), g = cv.getContext('2d');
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
function render() {
  g.clearRect(0, 0, W, H);
  if (S.mode === 'port') shotPort(g, S, CARDS);
  else if (S.mode === 'battle') shotBattle(g, S);
  else if (S.mode === 'tally') shotTally(g);
  else shotSail(g, S);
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
    if (k === 'enter' && S.dumped) { S.mode = 'tally'; S.gold = 2860; }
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
    if (x > 560 && x < 720 && y > 726 && y < 774) buy();
  }
  render();
});
window.render_game_to_text = () => JSON.stringify({ mode: S.mode, gold: S.gold, heel: S.heel,
  speed: S.speed, wind: S.wind, hull: S.hull, crew: S.crew, cacao: S.cacao, powder: S.powder,
  ballast: S.ballast, kills: S.kills, ports: S.ports, picked: S.picked, fired: S.fired,
  dumped: S.dumped, reload: S.reload });
window.advanceTime = () => { render(); };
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
