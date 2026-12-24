# avelia-open-realms
[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/cengtongming/avelia-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/cengtongming/avelia-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

<!-- TODO before submission: add the <sub>Entered on make.fun…</sub> referral line once the referral code is known. -->

**Avelia — Open Realms** is a complete, original, offline open-world adventure in a
**single HTML file**. One seamless hand-built world — a lantern-lit village, pine
forest, starfall meadow, mirror lake with a river, desert dunes with a ruined
shrine, and snowy Frostpeak — with a day/night cycle, weather, six NPCs with
dialogue, four quests plus a finale, sword combat against slimes, wolves and
scorpions, discoverable landmarks, a minimap with quest markers, and procedural
canvas art + WebAudio sound. No external assets, no network requests.

## Run it

Open `game/index.html` in a desktop browser (Chrome recommended) and press
**Enter**. That's it — no build step, no server, works fully offline.
Every file the game loads lives under `game/` (it is one self-contained file).

- `main.ts` — Node 22 hand-in program: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `vendor/makefun-game.ts` (the official kit file, unchanged)
- `game/index.html` — the playable offline game
- `screenshots/` — real renders of the game
- `LICENSE` — MIT

## How to play

- **Enter / Click** — begin (and keep exploring after the finale)
- **WASD / Arrow keys** — walk the open world
- **Shift** — sprint (drains stamina)
- **Space / J / Click** — swing your sword (click aims at the mouse)
- **E** — talk to NPCs, light braziers, advance dialogue
- **Q** — quest log · **P** — pause · **M** — mute

## The world

- **Five biomes + a village** on one 3400×2600 seamless map, joined by roads:
  Avelia Village, Whisperwood pine forest, Starfall Meadow, Mirror Lake and its
  river, Sunspire Dunes, and snowy Frostpeak. Discover all 6 landmarks for
  discovery toasts; hidden gems reward explorers at the far corners.
- **Living world**: a 5-minute day/night cycle (dawn gold, starry nights,
  lantern light pools, fireflies), drifting cloud shadows, rain showers,
  birds, rabbits, deer, butterflies, chimney smoke, a bobbing sailboat.
- **Six NPCs** — Elder Bram, Mira the herbalist, Guard Torin, Sella the fisher,
  Wren the ranger, Pip the merchant — each with dialogue, quest markers
  (`!` / `?` / `★`) and their own look; Pip sells healing stew.
- **Four quests + finale**: gather 6 glowing Sunpetals, deliver a parcel across
  the map to Mirror Lake, defeat 5 slimes at the village gate, and light the
  three ancient braziers (forest grove, desert ruin, snowy peak). Finish all
  four and return to Elder Bram to be named **Champion of Avelia**, with a
  stats screen (time, days, coins, foes, landmarks).
- **Combat**: slimes hop, wolves run fast, scorpions sting hard. Sword arcs,
  knockback, hit flashes, health bars, coin/heart drops, respawns, and a
  wake-up-in-the-village defeat loop.
- **HUD**: health/stamina bars, coin purse, day clock with weather icon,
  quest tracker with an on-screen objective marker and off-screen edge arrow
  with distance, and a biome minimap with NPC, landmark and quest markers.
- **Sound**: fully procedural WebAudio — sword whooshes, pickups, quest
  fanfares, generative ambient pads, birdsong by day, crickets by night.

Tip: `game/index.html?scene=lake` (also `village`, `combat`, `night`,
`dunes`, `frost`, `log`) jumps into staged scenes used for the screenshots;
`?selftest=1` runs headless logic checks and reports PASS/FAIL in the console.
