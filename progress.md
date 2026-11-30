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
- [ ] game/index.html (≤30 lines) + src/*.js (each ≤200 lines) + shots.json
- [ ] main.ts + serve.ts + vendor copy + LICENSE (done, commit 735b4b1)
- [ ] Shoot 4 screenshots 1280×800 + live-play probe (D/SPACE/ENTER/1/C)
- [ ] measure.py: canon, badge 300px, footer crop, gap ≥10px, rings 6/6,
      footer 4/4, index ≤30 lines, no overflow, 0 console errors
- [ ] check_ui.mjs 375px + 1280px
- [ ] show-me marks on 300px shots (badge + footer fixed?)
- [ ] Spec-compliance review vs brief (self, line by line)
- [ ] pre-submit-check PASS → report
