# Puzzle batches

This directory holds strict-JSON candidate batches for
`scripts/manage_puzzle_batch.py`, the safe check-and-promote workflow for
adding future puzzles to `puzzles.js` without hand-editing it or risking the
accepted historical archive.

`template.json` in this directory is a documentation placeholder only — its
dates (2027-01-01/02) and rows (`"REPLACE, THESE, WORDS, WITH, REAL*,
ANSWER"`) are deliberately invalid (wrong word lengths, wrong marker count,
non-contiguous with any real live schedule) so it can never be accidentally
promoted. Copy it, replace every date/theme/row with real content, then run
`check`.

## Format

```json
{
  "start": "YYYY-MM-DD",
  "end": "YYYY-MM-DD",
  "entries": [
    {"date": "YYYY-MM-DD", "theme": "Example", "row": "W1, W2, W3, W4, W5, FINAL"}
  ]
}
```

- `start`/`end` — the inclusive date range this batch is declaring, matching
  `PUZZLE_PUBLISHING_RANGE`'s shape in `puzzles.js`.
- `entries` — one object per date, **newest-to-oldest** (so the first entry's
  `date` is `end` and the last entry's `date` is `start`), matching
  `PUZZLE_ENTRIES`'s ordering in `puzzles.js`.
- Each entry needs exactly `date`, `theme`, `row` — same shape and asterisk
  marker rules as `puzzles.js` (see the `HOW TO ADD A PUZZLE` comment at the
  top of that file): five six-letter primary words plus one six-letter final
  word, six `*` markers total across the five primary words, marked letters
  an anagram of the final word.

## Commands

```sh
python3 scripts/manage_puzzle_batch.py check path/to/batch.json
python3 scripts/manage_puzzle_batch.py apply path/to/batch.json
```

`check` only ever reads — it never writes, regardless of outcome. `apply`
writes only when every check passes cleanly; on any failure it leaves the
target byte-for-byte unchanged. Both default to the repository-root
`puzzles.js` as the live schedule to check against / write into; pass
`--target path/to/file.js` to point at a different file (mainly useful for a
dry run against a scratch copy).

## Blocking vs warning

Every diagnostic `scripts/validate_puzzles.py` would report as `ERROR`
blocks `apply` and makes `check` exit nonzero (malformed dates, wrong row
shape, bad markers, anagram mismatches, duplicate/out-of-order dates,
schedule gaps, duplicate puzzles, self-identical scrambles, and so on — see
that script's module docstring for the full rule set). `WARNING` diagnostics
(theme reused, answer/final word reused, scramble preserves an obvious
4-letter run) are printed and counted but never block either command.

## Append-only boundary

This is the first, and so far only, batch workflow: **append-only**.

- The batch's `start` must be exactly one calendar day after the live
  `PUZZLE_PUBLISHING_RANGE.end`.
- `entries` must cover every day from `start` through `end` with no gaps.
- No candidate date may fall on or before the live end.
- The live `start` never changes; the merged schedule keeps the live start
  and adopts the batch's `end`.

Overlap, replacement, historical edits, gaps, and any attempt to change the
live start are always refused — there is no override flag.

## What a clean `apply` does

Validates twice — the batch's own declared range in isolation, then the full
proposed merged schedule (live entries + batch entries) — and, only if both
passes are free of `ERROR` diagnostics, atomically rewrites the target:

- Every existing live entry is preserved exactly (date/theme/row unchanged).
- Only `PUZZLE_PUBLISHING_RANGE` and `PUZZLE_ENTRIES` change; all other file
  content (comments, other code) is preserved verbatim.
- The write is atomic (temp file + rename) and refuses if the target changed
  on disk since it was read.

## Publish a batch by hand

GitHub Pages serves each dated puzzle even when the maintainer's computer is off. A person can prepare and release a batch with Python 3, Node.js for the game tests, and Git. Run the commands from the repository root. On Windows, use `py -3` or the path to a Python 3 executable in place of `python3`.

1. Read [the editorial standard](../juggle-autonomy/PUZZLE_QUALITY_STANDARD.md). For each date, draft the natural title and its obvious associations before considering length. In `puzzle-batches/QC-START-to-END.md`, record each of the six words in its intended sense, assess its form, familiarity, and direct connection, and identify the weakest word and its everyday alternative. Check the opening row in display order and whether all six answers are within reach in a minute of play. Record the payoff, a plausible competing final, and any first-time play result. Replace a failed word or set the puzzle aside.
2. Copy `puzzle-batches/template.json` to `puzzle-batches/candidate-START-to-END.json`, substituting actual dates. Begin the day after the current range ends. Check the words and themes for reuse within the batch, the live schedule, and `puzzle-batches/approved-live-puzzles-2026-06-17.js`. Ignore marker asterisks for this check. Cover the final and check the title for spoilers before marking letters.
3. Run the `check` and `apply` commands above with the candidate's path. Resolve batch errors and warnings before release. Then run the checks below. Confirm all tests run with Node.js available.

```sh
python3 scripts/validate_puzzles.py
python3 -m unittest discover -s scripts -p "test_*.py"
git diff --check
git diff -- puzzles.js
```

4. Inspect the puzzle diff. Only the new entries and range end should change. For a local preview, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/?date=YYYY-MM-DD` with a candidate date in a private browser window. Stop the server with Ctrl+C.
5. When Emaad approves publication, stage the reviewed puzzle file, candidate, and QC record, commit them, and push to `origin/main`. Verify that the public `puzzles.js` contains the new range end and open the first and last dates at [Play Juggle](https://playjuggle.github.io/). Further batches start on request.
