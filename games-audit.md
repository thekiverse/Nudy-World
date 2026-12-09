# NUDY WORLD ARCADE AUDIT (bp4i live → bp4j), Oct 19 2026 ~2:10 AM ET
Tested headless at 393x850 (mobile + touch), every tile opened from #/arcade, Play pressed, kit levels 5 and 10 jumped to, console watched.
"Before" = bp4i as found. "After" = bp4j. The only console line on every page is one blocked YouTube/font request from the test harness (not a site error).

| # | Game | Levels | LEVEL card | Boss 5 / 10 | Level select | Saved progress | Best score → member card | Sound (before → after) | Touch | Console | Fun (honest) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | EA Monster Run | 10 + L11 | yes | before: just faster · after: FEEDING FRENZY / MIDNIGHT FRENZY, HP bar (10/16 hits) or survive 32 s | yes | nw-lv-earun | yes (nw-best-earun) | on by default → muted by default, speaker toggle | tap jump/slide | 0 | strong; has own combos |
| 2 | Zone 6 Lick | 10 + L11 (own) | yes (own) | yes: vault door / chopper chase (own) | yes | own | yes | own sfx, now muted by default | stick + action | 0 | best game in the arcade |
| 3 | Slime Snake | 10 + L11 | yes | before: card only · after: THE BIG SLIME / THE SLIME KING intro | yes | nw-lv-snake | yes | none → synth hit/level/boss sounds + toggle | stick | 0 | good, world skins |
| 4 | Zone 6 Runner | 10 + L11 | yes | before: just faster · after: MONEY RUSH / THE BIG LICK, HP bar | yes | yes | yes | → muted default | tap | 0 | good |
| 5 | Whack-a-Monster | 10 → 10 + L11 | yes | DOUBLE TROUBLE / THE MONSTER MOB (pairs pop) | yes | yes | yes | none → sounds + toggle | tap | 0 | ok, now juicier (sparks, +pops, combo) |
| 6 | Gumbo Drop | 10 → 10 + L11 | yes | ROACH RUSH / THE ROACH KING | yes | yes | yes | none → sounds + toggle | drag/stick | 0 | good |
| 7 | Guess the Era | 10 → 10 + L11 | yes | THE DAY-ONE TEST / THE OG FAN EXAM (7 q, 5 to pass) | yes | yes | yes | none → sounds + toggle | tap | 0 | good for fans |
| 8 | Finish the Bar | 10 → 10 + L11 | yes | THE CYPHER / THE FINAL CYPHER | yes | yes | yes | none → sounds + toggle | tap | 0 | good for fans |
| 9 | Nightmare Maze | 10 + L11 (board clears) | yes | LIGHTS + SIRENS / THE WHOLE PRECINCT (faster cops) | yes | yes | yes (nw-best-chase) | → muted default | stick | 0 | good (no guns) |
| 10 | Slimeball Slither | 10 + L11 (board clears) | yes | RUSH HOUR / MIDNIGHT TRAFFIC | yes | yes | yes (nw-best-hop) | → muted default | stick | 0 | good |
| 11 | Slime Flap | 10 + L11 | yes | before: just faster · after: THE DRIP GATES / THE SLIME WALL, HP bar | yes | yes | yes | → muted default | tap | 0 | good, now combo text |
| 12 | Ev4l Invaders | 10 + L11 | yes | before: just faster · after: DR. EV4L'S ARMY / FINAL WAVE, HP bar | yes | yes | yes | → muted default | stick + fire | 0 | strong |
| 13 | Booth Beats | 10 + L11 | yes | before: just faster · after: THE DOUBLE-TIME DROP / THE ENCORE, HP bar | yes | yes | yes | → muted default | tap lanes | 0 | good |
| 14 | Nudy Land Coaster | 10 + L11 | yes | real boss (fireworks gone wrong) + new intro card | yes | yes | yes | → muted default | tap | 0 | good |
| 15 | Sli'merre Stack | 10 + L11 | yes | real boss (the storm) + intro | yes | yes | yes | → muted default | tap | 0 | good |
| 16 | Anyways Orbit | 10 + L11 | yes | real boss (the ink arm) + intro | yes | yes | yes | → muted default | tap | 0 | ok |
| 17 | Rich Shooter Hoops | 10 + L11 | yes | real boss (moving hoop) + intro | yes | yes | yes | → muted default | tap | 0 | good (no guns) |
| 18 | Sli'merre 2 Slide | 10 + L11 | yes | real boss (flame walls) + intro | yes | yes | yes | → muted default | stick | 0 | good |
| 19 | Paradise Dive | 10 + L11 | yes | real boss (Jelly King) + intro | yes | yes | yes | → muted default | hold | 0 | good |
| 20 | Paisley Recall | 10 + L11 | yes | real boss (spinning pads) + intro | yes | yes | yes | → muted default | tap pads | 0 | ok (memory game) |

## Broken games found
None crashed or threw a page error. Gaps: (a) sound played ON by default on every canvas game; (b) the 4 DOM games (Whack, Gumbo, Guess, Bar) had no L11 and no sound at all; (c) 6 kit games had "boss" levels that were only faster; (d) Halloween L11 switched off Nov 1 00:00 instead of staying open through Nov 2; (e) best scores only synced on the DOM close button, not when a canvas game closed.

## What bp4j added (nw-fire.js + kit/lvui/games2 edits)
- Sound: one synth kit, muted by default for everyone (key cl-snd); speaker toggle on canvas games (existing) and a new one in the DOM game header. Hit blip that climbs with the combo, combo chime, ouch buzz, level-up fanfare, boss siren, boss-down blast, haunted drone.
- Juice: COMBO xN slam text, screen shake + red flash when you lose a life, particle bursts, tap sparks and +points pops on the DOM games, boss HP bar with BOSS DOWN! / SURVIVED! / ZONE 6 CHAMP.
- Boss intro card: hazard stripes, blinking WARNING · BOSS INCOMING, the boss name, how to beat it, 2.7 s.
- LEVEL cards name a Zone 6 place per level (Bouldercrest Rd, Gresham Park, Glenwood Ave, Flat Shoals, Moreland Ave, Candler Rd, East Atlanta Village, I-20 at Midnight).
- Halloween L11 open through the end of Nov 2 (games only; site decor unchanged). DOM games get fog, bats and glowing pumpkins on L11.
- Scores sync to the member card when any game closes or ends.
