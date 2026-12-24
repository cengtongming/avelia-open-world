// Avelia — Open Realms: hand-in program for the make.fun open-world bounty.
// The playable game is the single offline file game/index.html (open it in a
// desktop browser, press Enter; WASD move, Shift sprint, Space/J/click sword,
// E talk/interact, Q quest log, P pause, M mute). This Node 22 program copies
// game/ and screenshots/ to the output directory and writes dossier.json
// there with the vendored make.fun library, exactly as the bounty requires.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Author: 曾通铭 · License: MIT (see LICENSE)

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: dossier text, screenshot count/size, game tree size.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Avelia — Open Realms handed in: game/, screenshots/, dossier.json');
