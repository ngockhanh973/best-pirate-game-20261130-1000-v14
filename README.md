# TIDEWRAKE — a salt-chart pirate game (make.fun v14, BRINEGILT)

Helm the brig **Brine Meridian** across a charted dusk sea. The wind bends your
cannon arc with the heel of the ship, so a ranging shot misses until you level
the guns.

## How to play

- **WASD** — helm (A/D change heel, which bends the cannon arc)
- **SPACE** — fire a volley
- **ENTER** — sail on to the next port / buy / count the tally
- **1 / 2 / 3** — pick one of three offers at port (mouse click works too)
- **C** — dump cargo to level the guns

## One voyage

1. **Sail** (gold 1,240, heel 14°, wind NW 14 kt) — the ranging arc bends wide
   and misses the Crimson Sloop 2.1 nm off.
2. **Copperlaw Reach** — pick 1 of 3: cacao +12 crates for 180g (heel 14°→20°,
   speed 9.2→7.8 kn, gold →1,060), powder +8 kegs for 140g (reload 3.6s→1.6s),
   or crew +6 hands for 200g (reload 3.6s→2.6s). Enemy 4.5 nm and closing.
3. **Battle** — dump 6 crates (ballast 44t→60t): heel 20°→9°, speed 7.8→8.4 kn,
   wind W 18 kt. The AFTER arc lands dead centre; the sloop strikes,
   prize +1,400g — but her reply costs you 69 hull (100%→31%).
4. **The Tally** — 1,240 − 180 + 1,400 + 640 cargo − 240 wages = **2,860 gold**,
   **profit 2,040g**. Pick 1 of 3 next voyages: north (ice & ivory), east
   (spice & storm), south (wreck & gold).

## Screenshots

`1-gameplay.jpg` thesis (ship + chart + crew/cargo panel + enemy on the
horizon + cannon arc on the water) · `2-decision.jpg` pick 1 of 3 ·
`3-battle.jpg` BEFORE/AFTER arcs, dump, 6 ringed crates · `4-debrief.jpg`
the tally, heel/wind graphs, 3 next voyages.

Play offline from static files: `node serve.ts`, open http://localhost:8080.
