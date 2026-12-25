// CARRY THE DAWN — entry point for the make.fun game kit.
// Copies the playable game and its screenshots into the output directory
// and writes dossier.json through the kit's buildDossier helper.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const TITLE = 'CARRY THE DAWN — 6 regions, 18 beacons, 24 quests, 72 waystones, 7 days';
const HOW_TO_PLAY =
  'WASD/arrows move the lantern courier, E interacts, click hotspots and signposts, ' +
  'M opens the valley map, Q the quest ledger, R restarts with a new order. ' +
  'Light all 18 beacons in 7 days: every fork costs oil, money or time ' +
  '(FERRY -20 / MARKET +OIL / CLIFF -1 DAY), and the order you light villages ' +
  'changes oil prices, quest rewards and which routes stay open.';
const SCALE =
  '6 regions, 18 beacons, 24 quests, 12 NPCs, 72 waystones, 16 routes, ' +
  '7 days / 36 action points, beacon oil total 200.';

function clearInside(dir: string): void {
  // Clear only the entries inside the output directory. Removing the
  // directory itself fails in the scorer sandbox, so never do that.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  // The grader does not run with the repository as working directory,
  // so locate game/ and screenshots/ relative to this file, never cwd.
  const root = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  clearInside(outDir);

  cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

  const screenshots = readdirSync(join(root, 'screenshots'))
    .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
    .sort();
  // The vendored helper reads game/ + screenshots/ back out of the output
  // directory and returns the exact dossier bytes the judge view is built
  // from; hand-writing dossier fields would fail dossier_matches.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  if (screenshots.length < 3) throw new Error(`need 3-4 screenshots, found ${screenshots.length}`);
  console.log(`${TITLE} packaged: game/, ${screenshots.length} screenshots, dossier.json (${dossier.length} bytes)`);
  console.log(`How to play: ${HOW_TO_PLAY}`);
  console.log(`Scale: ${SCALE}`);
}

main();
