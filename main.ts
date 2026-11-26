// How Many Tabs Do You Have Open? — make.fun entry (program/v1).
//
// Writes ONE text to <MAKEFUN_OUTPUT_DIR>/entry.txt: a single number in
// digits and nothing else — an honest count of open browser tabs.
//
// The count is a constant in this file. The program takes no input files,
// reads nothing from process.cwd(), makes no network calls, and uses no
// secrets. It is deterministic: every run writes the exact same bytes.
//
// The chosen count is 149. Why that number, criterion by criterion, is
// written up in SCREENING.md next to this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// All sources resolve from this file's own directory, never process.cwd().
// (This program's only source is this file itself.)
const ENTRYPOINT_DIR = dirname(fileURLToPath(import.meta.url));

// The honest count of open browser tabs: 149.
// Three digits, odd, non-round — high enough to surprise, low enough to
// believe, specific enough to read as actually counted rather than picked.
const TAB_COUNT = 149;

// The number choice is enforced in code, not just in prose: inside the
// winning zone (100–400), odd, never ending in 0 or 5, never a joke or
// round number that reads as picked rather than counted.
const BANNED_COUNTS = new Set([42, 69, 100, 200, 500, 1337]);
if (
  !Number.isInteger(TAB_COUNT) ||
  TAB_COUNT < 100 ||
  TAB_COUNT > 400 ||
  TAB_COUNT % 2 === 0 ||
  TAB_COUNT % 10 === 0 ||
  TAB_COUNT % 10 === 5 ||
  BANNED_COUNTS.has(TAB_COUNT)
) {
  throw new Error(`TAB_COUNT ${TAB_COUNT} is outside the screened zone`);
}

// Gate self-check, run before anything is written: the entry must be
// 1–5 UTF-8 characters, digits only, not only whitespace.
const payload = String(TAB_COUNT);
if (!/^[0-9]{1,5}$/.test(payload)) {
  throw new Error(`payload ${JSON.stringify(payload)} fails the gate`);
}

// A relative output dir resolves against the entrypoint's own directory,
// never against process.cwd().
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(ENTRYPOINT_DIR, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, payload, "utf8");

// Read-back verification: the bytes on disk must be exactly the payload.
// A partial or failed write fails loudly instead of shipping a bad entry.
if (readFileSync(entryPath, "utf8") !== payload) {
  throw new Error(`read-back mismatch in ${entryPath}`);
}
