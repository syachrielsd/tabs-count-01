# Screening — "How Many Tabs Do You Have Open?"

**Chosen number: `149`**

## How the number was picked

The field will split two ways, and both ways lose. Ordinary counts
(8, 12, 20, 47) are honest but unsurprising. Shock numbers (999, 1000,
99999) are surprising but nobody believes them — the brief says so
outright: "Size for its own sake does not count." The winning zone is
therefore a specific, non-round 3-digit count: high enough to surprise,
low enough to believe, odd-looking enough to read as actually counted
rather than picked.

149 sits in that zone. It is the count of a real tab hoarder: several
browser windows, research rabbit holes, documentation left open "to read
later", a half-finished side project in one window and a shopping cart in
another. Not a round hundred, not a joke, not a number anyone would
choose to impress — a number someone would read off their tab counter.

149 was chosen over 137 deliberately. 137 is the canonical
"random-looking prime" and a famous physics constant, which makes it the
most likely number for another entrant to land on — and byte-identical
entries share one rate, with the earlier receipt placing first. 149
carries the same judge-brief qualities (odd, prime, three digits,
non-round, ends in 9) with no cultural loading and no focal-point
collision risk.

Banned and rejected: 42, 69, 1337 (jokes — read as picked, not counted);
100, 200, 500 (round — read as estimated, not counted); 999, 1000+
(absurd — fail believability); single- and double-digit counts (lose on
surprise to any 3-digit entry).

## Criterion-by-criterion defence (judge's order)

1. **A single number that reads as a real count of open browser tabs.**
   149 is exactly that. Three digits is a lot of tabs, but it is a count
   a heavy browser user genuinely has open right now — multiple windows,
   dozens of tabs each. It loses to no plausible count on this criterion.

2. **Exactly one number in digits, no words, no punctuation, no second
   number.** The entry file is the three bytes `149` and nothing else.
   No newline, no space, no second figure to trip the gate or the judge.

3. **Surprising — far higher, far lower, or stranger than the field
   would guess.** Against the field's normal cluster (single digits,
   teens, 20s–40s) 149 is far higher — roughly 3–10× what most people
   guess. Against round hundreds it is stranger: it does not look
   estimated. It wins this criterion against almost the whole field
   except the absurd numbers, which it then beats on the next criterion.

4. **Believable as an honest answer, a number a real person could have
   open right now.** 149 is believable where 999 is not. Browsers hold
   hundreds of tabs without breaking; researchers, developers and
   chronic "read it later" savers live in the 100–200 band every day.
   The number is high but ordinary in kind — a habit, not a stunt.

5. **Hints at a life behind it, a habit or a situation, without a word
   of explanation.** 149 hints at the rabbit-hole researcher: someone
   who opens a tab for every question a page raises and never closes
   any of them. The odd, unrounded figure is itself the hint — nobody
   picks 149 to show off; 149 is what you get when you actually count.

## Gate check

- File: `/output/entry.txt`, written by `main.ts` from
  `MAKEFUN_OUTPUT_DIR` (default `/output`).
- Content: `149` — 3 UTF-8 characters, digits only, not only whitespace.
- Gate requires 1–5 characters: 3 is inside.
- Deterministic: the count is a constant in `main.ts`; every run writes
  identical bytes (verified byte-identical across two independent runs —
  see verification hashes below).

## Verification

Two grader-style runs from `/tmp` (never inside a sandbox render):

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/tabs-verify-1`
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/tabs-verify-2`
- Both `entry.txt` files byte-identical (`cmp` clean); each is exactly
  the 3 bytes `149` (no newline, no whitespace).
- sha256 of both files:
  `05ada863a4cf9660fd8c68e2295f1d35b2264815f5b605003d6625bd9e0492cf`
- Gate + zone asserted programmatically on both files: 1–5 chars, digits
  only, not whitespace-only; 149 in 100–400, odd, not ending in 0/5,
  not a banned joke/round number.
- Node v24.22.1 runs `main.ts` directly (grader runs Node 22.23.4, same
  type-stripping behaviour). The `MODULE_TYPELESS_PACKAGE_JSON` warning
  on stderr is harmless — stdout/exit code unaffected, entry written.
