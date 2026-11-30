# TIDEWRAKE v14 — progress.md

Original prompt: Build pirate game v14 (slug best-pirate-game-20261130-1000) for
make.fun, from the v14 brief: v13 + fix 2 legibility bugs (thin-serif "★ NEW BEST"
badge read as "NIW BLST"; thin italic footer read as "CIART … EMBLRWAKE" and
crowded against the hint line). Keep everything good in v13, new identity name +
palette/font in the dusk family, fresh code, repo
ngockhanh973/best-pirate-game-20261130-1000-v14. No submit, no GLM judging —
build + pre-submit + report only. Deadline 17:00 +07 01/12.

## §2b (1) Identity + token system — BRINEGILT
- Identity: **BRINEGILT** — salt-chart dusk: a brass-gilt chart line drawn over a
  deep teal sea at dusk. New name (not EMBERWAKE / SALTEMBER / COPPERDUSK /
  GILT-TIDE). One identity across all 4 shots: same dusk band, same brass route
  line, same parchment panels, same footer pill.
- Tokens: sea-deep #0C2833 · sea-mid #155263 · dusk #A63A22 → #6E2418 (burnt
  sienna band) · brass #E9A93C · parchment #F3E4C2 · ink #20180F · blood #C0392B
  · foam #D8E8E4.
- Type: display serif Georgia for big headings only; EVERYTHING under 30px and
  every critical label in BOLD SANS (Arial/Helvetica 700–900) — the v14 fix.
  Badge "★ NEW BEST": 900-weight sans, 30px, letterspaced, ink on brass.
  Footer: bold-italic sans 20px, parchment on ink pill, gap ≥14px under hint.
- Layout concept: dusk band across the top (sun + title), charted sea with grid
  + depth rings below, parchment stat panels at the corners, brass route line
  through the 6-port chart. Boldness spent in ONE place: the brass badge +
  tally number; everything else quiet and disciplined.
- Anti-default review (frontend-design): brief pins the dusk look, so the
  cream+terracotta default is rejected as palette; ui-ux-pro-max returned a
  generic Retro-Futurism / neon system — rejected, brief's dusk words win.
  No ALL-CAPS eyebrow over every heading, no "A · B · C" meta strings, no
  monospace data labels, no "→" link tails.

## §2b (2) Palette/font NEW each version
- ui-ux-pro-max search run: `pirate game nautical adventure --design-system`
  returned Retro-Futurism (#2563EB/#F97316/Inter) — NOT used (wrong family).
  v14 palette above is new vs v13 (deeper teal #0C2833, burnt-sienna dusk
  #A63A22, brass #E9A93C, parchment #F3E4C2) and new type rule (bold sans for
  all small text; v13 used thin Didone serif for badge/footer — the bug).

## Canon (frozen)
- GOLD 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240).
  Prize 100 hull × 14g. Cargo 18×35 + 2×5 = 640. Wages 24×10 = 240.
  Profit 2,040. Heel 14° → 20° → 9°. Speed 9.2 → 7.8 → 8.4 kn.
  Wind NW 14 kt → W 18 kt. Reload 3.6s (→1.6s powder, →2.6s crew, 4.1s
  battle). Ballast 44t/120t → 60t/120t. Cacao 12 → 24 → 18 (dump 6).
  Powder 8 → 6. Crew 24. Hull 100% → 31% (−69). Ports 1/6 → 2/6. Kills 0 → 1.

## TODO
- [x] Repo + makefun anchor (round 34414972, root commit 0ff7e26) + GitHub push
- [x] game/index.html (≤30 lines) + src/*.js (each ≤200 lines) + shots.json
- [x] main.ts + serve.ts + vendor copy + LICENSE (done, commit 735b4b1)
- [x] Shoot 4 screenshots 1280×800 + live-play probe (D/SPACE/ENTER/1/C)
- [x] measure.py: canon, badge 300px, footer crop, gap ≥10px, rings 6/6,
      footer 4/4, index ≤30 lines, no overflow, 0 console errors
- [x] check_ui.mjs 375px + 1280px
- [x] show-me marks on 300px shots (badge + footer fixed?)
- [x] Spec-compliance review vs brief (self, line by line)
- [x] pre-submit-check PASS (89.0% authored, unwritten 11.0%) → report

## §2b evidence (continued)
3. senior-frontend check_ui.mjs: `node .../check_ui.mjs http://localhost:8140/
   --out v14-tools/ui-check` → 1280px: consoleErrors [], overflowPx 0,
   screenshot page-1280.png viewed (clean). 375px: overflow 453px from the
   fixed 1280 canvas — by design (kit: desktop browser game); no fix.
   Keyboard: full probe D/SPACE/ENTER/1/C passes; mouse click on cards +
   SAIL ON implemented. States: sail/port/battle/tally/new-voyage all
   exercised live.
4. Spec-compliance review (self, line by line vs pirate-v14-brief.md):
   - FIX 1 badge bold sans: PASS — 900-weight Arial Black 30px, dark px in
     badge 1732 (>900 threshold), reads "NEW BEST" at 300px (crop verified).
   - FIX 2 footer bold + gap: PASS — bold-italic sans 20px on ink pill,
     pill top 767, gap 15px (≥10) on 4/4 shots, reads
     "CHART OF THE SIX PORTS — BRINEGILT" (crop verified).
   - index.html 14 lines (≤30): PASS. Every JS ≤200 lines: PASS
     (ink 125, panels 99, shots 155, tidewrake 88).
   - Ring white 6/6 crates shot 3: PASS (measure.py side-arc check).
   - Footer 4/4 shots, pill 766–794, 6px clear of 800 edge: PASS.
     0px chạm hint/ballast: PASS (gap 15px; ballast x starts 470,
     footer pill ends ~460).
   - Shot 4 "PROFIT 2,040g": PASS (visible in summary line).
   - Arc BEFORE ends (800,255) red, AFTER ends (880,320) gold, gap ~103px:
     PASS (machine: red px 17, gold px 69 near endpoints;
     dist = sqrt(80²+65²) ≈ 103).
   - Canon: gold 1240/1060/2460/2860, heel 14→20→9, speed 9.2→7.8→8.4,
     wind NW14→W18, reload 3.6 (→1.6 powder, →2.6 crew, 4.1 battle),
     ballast 44→60/120, cacao 12→24→18, powder 8→6, crew 24,
     hull 100→31 (−69), ports 1/6→2/6, kills 0→1: PASS — all in
     shoot-log.txt states + visible in shots (verified by eye).
   - Shot 1 four mandatory elements: ship + chart + crew/cargo panel +
     enemy on horizon + cannon arc on water: PASS. Shot 2 PICK 1 OF 3 +
     ballast gauge + enemy 4.5 nm: PASS (ballast gauge added, was missing
     in v13). Shot 3 BEFORE/AFTER + DUMP banner + −69/−29×2 + 6 crates:
     PASS. Shot 4 THE TALLY + heel/wind graphs + 3 next voyages: PASS.
   - New identity name BRINEGILT (≠ EMBERWAKE/SALTEMBER/COPPERDUSK/
     GILT-TIDE) + new palette/font in dusk family: PASS.
   - No code from prior versions read: only v13 IMAGES viewed + brief.
     All game code written fresh in this session.
5. show-me marks: v14-tools/v14-showme-marks.json — 0 marks, all 4 shots
   read clean at 300px; badge + footer crops attached as evidence.
6. One identity across 4 shots: BRINEGILT dusk band + brass route +
   parchment panels + ink footer pill in every shot: PASS.

## Layout fixes found by visual inspection (senior-frontend, real browser)
- Hull bar overlapped "HULL 100%" → bar moved right (bx x+150, w 170).
- Wind sub-line clipped by sloop sail tip → sloop moved to (1065,265),
  label y 335, clears compass N.
- Ballast label hidden behind its own bar → stacked layout (label row +
  full-width bar), panel h 56 at y 740 (shots 1/3), y 660 (shot 2).
- Port scene: sun behind title, PICK line over Gullrest isle, ENEMY pill
  clipped by CREW card, ship over island label, Wreckbell label behind
  ballast → port scene draws only 2 bottom isles + sun at x 200; enemy
  cluster moved up; ship (250,660), label y 700.
- Tally: textAlign leaked from txt() helper → FINAL GOLD overlapped the
  WIND graph, route text centred off-panel, LEDGER centred; fixed with
  explicit textAlign before each fillText. Profit line overflowed panel →
  shortened to 18px. Mini-chart labels clamped inside panel (compact mode).
- Battle: "−29 ×2" pill clipped by chart → moved to x 720; SALTPIRE label
  buried under target rings → redrawn last; crates label sat on Wreckbell
  isle → battle scene drops that isle.
- shoot-log.txt written into screenshots/ broke main.ts (5 files > 4 cap)
  → log moved to repo root; main.ts now builds dossier.json (732K) clean.
