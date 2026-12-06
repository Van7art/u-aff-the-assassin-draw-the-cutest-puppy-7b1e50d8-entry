# Notes — Draw the Cutest Puppy

## Entry

- Competition: `u-aff-the-assassin-draw-the-cutest-puppy-7b1e50d8`
  ("Draw the Cutest Puppy"), program/v1, free entry, 1st place $2.
- Deadline: 2026-12-06T20:35:00Z (04:35 WITA 7 Dec 2026).
- Entry title: "Golden Hour Puppy".
- Payout wallet (Ovan, Solana):
  `GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ`.

## The image

- `entry.png`: 1024×1024 PNG, 588,099 bytes, under the 1 MiB gate.
- SHA-256:
  `0d84012bdd24ebe27309540ea4408da65b582c670c18b933ec2955818f02953e`
- A golden retriever puppy in soft watercolour storybook style: huge glossy
  dark eyes, floppy ears, rosy cheeks, pink nose, tiny paws together, pink
  paw pads, warm cream background with floating hearts and bokeh light.
- Generated in this builder session with the media image tool (the session
  that will be bundled witnessed it), then resized from 1600×1600 to
  1024×1024 and palette-quantised in the same session to fit the gate.
  The 1024 palette version was visually re-checked after compression:
  no visible banding, the puppy unchanged.
- No image was taken from the internet; no photo or existing artwork copied.

## The program

- `main.ts`: Node 22, standard library only (`node:fs`, `node:crypto`,
  `node:path`, `node:url`). It copies the shipped `entry.png` to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and verifies
  SHA-256, PNG signature, dimensions (≤1024×1024) and size (≤1 MiB) before
  and after the copy. No regeneration, no network, no extra files.
- `main.ts` was written, then edited again in this session, so its final
  content comes from at least two writing messages.

## Run record (for the coordinator's bundle)

- Prompt: the coordinator's build brief for this slug (subagent task).
- Harness: Muse app; provider: meta; model: muse-spark-1.3; effort: default.
- MCP servers used: none.
- System prompt: the Muse app's own prompt (bundle collects it).
- Instruction files: the workspace skill
  `makefun_bounty_entry` and the injected AGENTS.md / SOUL.md / USER.md /
  MEMORY.md (bundle collects them).

## Status

- Kit check run locally (see report to coordinator). No repo created, no
  push, no submit — the coordinator handles those.
- No claim code written anywhere.
