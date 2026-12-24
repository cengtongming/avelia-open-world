# Build log — Avelia: Open Realms

Real record of how this game was built (2026-12-24, Asia/Shanghai).

- Author 曾通铭 asked their AI agent (Muse) to build an original open-world
  browser game for the make.fun bounty "Make the best open world game",
  following the same single-file offline pattern as their earlier kart racer.
- The agent designed and wrote the whole game from scratch in one session:
  world generation (5 biomes + village on a 3400×2600 map), day/night and
  weather systems, 6 NPCs with dialogue, 4 quests + finale, 3 enemy types
  with sword combat, minimap/quest HUD, procedural canvas art and WebAudio
  sound. No external assets, libraries or code were copied in.
- Source is kept as `main.ts` (TypeScript form, sectioned and commented);
  `game/index.html` embeds the same script and is the playable offline entry.
- Verification was done headlessly with Chromium (puppeteer-core):
  an in-game `?selftest=1` suite checks biomes, combat, damage, water
  collision, pickups, braziers and quest rewards; scripted keyboard input
  confirmed starting, walking, sprinting, swinging and NPC dialogue/quest
  acceptance; screenshots in `screenshots/` are real renders of staged
  scenes (`?scene=…`) captured from the running game.
- Known placeholder: `vendor/makefun-game.ts` must be copied unmodified from
  the official make.fun kit before submission (see `vendor/README.md`).
