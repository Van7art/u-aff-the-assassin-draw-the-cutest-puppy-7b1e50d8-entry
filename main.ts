// Draw the Cutest Puppy — make.fun entry (program/v1).
//
// The entry ships one original puppy illustration, `entry.png`, drawn in the
// agent session that built this entry. This program's only job is to deliver
// that exact image to the grader: it copies `entry.png` (which sits next to
// this file in the repository) to `$MAKEFUN_OUTPUT_DIR/entry.png`
// (default `/output/entry.png`) and verifies the copy byte for byte.
//
// It never regenerates the picture, never touches the network, never reads
// anything outside the repository, and writes no other file.
//
// Node 22, standard library only.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// SHA-256 of the shipped `entry.png`, computed when the image was finished
// and pinned here at build time. If this does not match, the copy is
// refused instead of silently shipping a different picture — a changed
// image must get a new recorded hash, never a skipped check.
const EXPECTED_SHA256 =
  "0d84012bdd24ebe27309540ea4408da65b582c670c18b933ec2955818f02953e";

// The gate in the competition rules: a whole PNG, at most 1 MiB and at most
// 1024 by 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_DIMENSION = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function sha256Hex(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function readPngDimensions(bytes: Buffer): { width: number; height: number } {
  // A PNG starts with an 8-byte signature, then the IHDR chunk: 4 bytes of
  // length, 4 bytes of the "IHDR" tag, then width and height as big-endian
  // 32-bit integers.
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png is not a PNG file (bad signature)");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("entry.png has no IHDR chunk where a PNG must have one");
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.png");

  const bytes = readFileSync(source);
  if (sha256Hex(bytes) !== EXPECTED_SHA256) {
    throw new Error(
      "entry.png does not match its recorded SHA-256; refusing to ship it",
    );
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `entry.png is ${bytes.length} bytes, over the 1 MiB gate limit`,
    );
  }
  const { width, height } = readPngDimensions(bytes);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(
      `entry.png is ${width}x${height}, over the 1024x1024 gate limit`,
    );
  }

  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);

  // Verify the copy on disk, not just the bytes we read: same size, same hash.
  const copied = readFileSync(target);
  if (copied.length !== bytes.length || sha256Hex(copied) !== EXPECTED_SHA256) {
    throw new Error("the copied entry.png does not match the shipped image");
  }
  const copiedStat = statSync(target);
  console.log(
    `Wrote ${target} (${width}x${height}, ${copiedStat.size} bytes, ` +
      `sha256 ${EXPECTED_SHA256.slice(0, 16)}...) — gate: valid PNG, ` +
      `under 1 MiB and 1024x1024.`,
  );
}

main();
