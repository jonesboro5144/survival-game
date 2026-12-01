# Emberwild — Survive the Night

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/jonesboro5144/survival-game/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/jonesboro5144/survival-game/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)

A tiny top-down survival game for make.fun's "Make the best survival game" bounty ($100 pot, 50 paid places).

A dark pine forest. One campfire. Hungry wolves in the dark. Gather wood, berries and stone by day, keep the fire alive, keep yourself warm and fed, and see how many dawns you can reach. Each dawn brings more wolves — days survived is your score.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Controls: WASD / arrows to move, Shift to run, Space to chop trees / fight, E to gather, Q to eat a berry, F to feed the fire with wood, P / Esc to pause, Enter to start, R to restart. Touch: virtual joystick + action buttons.

## How it is built

- `game/index.html` — the whole game, one static file, no libraries, no network, no assets: every pine, wolf, berry bush, ember and firefly is drawn on canvas, with a day/night cycle, fire glow and fog.
- `main.ts` — the make.fun entrypoint: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — 4 staged screenshots (`?shot=start|gather|night|end&seed=1`), first by name is the cover.

## Run it (grader)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
