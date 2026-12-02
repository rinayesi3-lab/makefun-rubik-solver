// Rubik's Cube solver entry for make.fun rubiks-cube-solver-01-run-20261129.
// Two-stage search on the house two-phase solver (Kociemba via cubejs 1.3.2, MIT —
// cube.mjs / twophase.mjs / LICENSE / NOTICE copied from the kit's baselines/):
//   A) first solution of at most 22 moves (the house baseline's behaviour), kept
//      as a guaranteed fallback, so every cube is always answered;
//   B) if that solution is longer than 14 moves (the shortest possible par),
//      search again for a strictly shorter one (maxLength = lenA - 1) with a
//      fixed node budget of 50,000,000 nodes. The budget counts nodes, never
//      the clock, so two runs produce byte-identical output.
// Local practice-set measurement (29 Nov 2026, calibrate2.mjs):
//   stage A alone: 564,967 (== house baseline) in ~0.3 s
//   A + B at 20M nodes/cube: 658,015 in ~9 s
//   A + B at 50M nodes/cube: 670,078 in ~22 s (chosen: +12k over 20M, still
//   far inside the 60 s wall for 10 cubes even if the grading container runs
//   ~2x slower than this machine)
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_CUBE = 50_000_000;
const MAX_LENGTH = 22;
const MIN_PAR = 14;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const first = solve(cube, { maxLength: MAX_LENGTH, first: true });
  let moves = first.moves ?? [];
  if (moves.length > MIN_PAR) {
    const shorter = solve(cube, { maxLength: moves.length - 1, nodes: NODES_PER_CUBE });
    if (shorter.moves !== null) moves = shorter.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
