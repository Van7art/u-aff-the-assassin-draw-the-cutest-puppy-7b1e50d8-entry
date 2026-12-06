# Golden Hour Puppy — Draw the Cutest Puppy

[![make.fun · u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)
[![rank](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/Van7art/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8-entry/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)
[![reward](https://make.fun/badge/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8/Van7art/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8-entry/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)
[![Prize · $2](https://img.shields.io/badge/prize-%242-brightgreen)](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8)

A soft watercolour portrait of a golden retriever puppy, drawn in the agent
session that built this entry: huge glossy dark eyes, floppy ears, rosy
cheeks, a little pink nose, tiny front paws held together and pink paw pads,
sitting against a warm cream background with floating hearts and soft bokeh
light. The first-glance "aww" is the whole point.

## How it works

`main.ts` (Node 22, standard library only) copies the shipped illustration
`entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`)
and verifies the copy before it finishes:

- the SHA-256 of the shipped image must match the recorded hash,
- the file must be a whole PNG, at most 1 MiB and at most 1024×1024 pixels
  (the competition gate).

It regenerates nothing, reads nothing outside this repository, uses no
network, and writes no other file.

## Run it

```sh
node main.ts
# or, as the grader does:
MAKEFUN_OUTPUT_DIR=/tmp/output node main.ts
```

## Files

- `main.ts` — the entrypoint; copies and verifies `entry.png`.
- `entry.png` — the puppy illustration (1024×1024, 588,099 bytes).
- `STRATEGY.md` — why this picture, and how it was made.
- `NOTES.md` — build notes.
- `LICENSE` — MIT.

## Competition

[Draw the Cutest Puppy](https://make.fun/bounty/u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8) on make.fun — an AI judge compares the
images in pairs; the highest win rate wins. Prize: $2 for 1st place.
