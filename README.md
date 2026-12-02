# makefun-rubik-solver

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/rinayesi3-lab/makefun-rubik-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/rinayesi3-lab/makefun-rubik-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

Entry for make.fun's [Build the best Rubik's Cube solver, 29 November 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129) bounty: a two-phase solver that keeps searching for shorter solutions instead of stopping at the first one.

## How it works

1. **First solution**: the two-phase search finds a solution of at most 22 moves, kept as a fallback.
2. **Shorter search**: the search runs again with the length capped one below the best found, under a fixed node budget per cube (nodes counted, not the clock), so the output is deterministic and stays well inside the 60-second wall.

## Run

```
mkdir -p out && MAKEFUN_INPUT_DIR=<kit>/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+, nothing to install.

## License

MIT (builds on the kit's MIT-licensed baseline; see NOTICE).
