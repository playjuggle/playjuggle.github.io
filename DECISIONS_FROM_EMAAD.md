# Decisions from Emaad

Newest first. Read the latest applicable decision before starting work.
Each entry is an executive decision and is binding until a later entry supersedes it.

## 2026-11-29 — Everyday topics for a speed game

Juggle is intended to take under a minute with a reasonable amount of thinking. Choose common topics and answers a player is likely to think of while looking at the letters. Keep the current scrambling and Shuffle behavior. Emaad approved publishing School Supplies for November 29 and the revised editorial standard after validation.

## 2026-11-29 — Correct the 16 reviewed puzzles

Emaad approved replacing November 29 through December 14 and publishing the corrections and typing-outline fix after validation. An older word may return in these rewrites when it earns its place. An existing save for a corrected puzzle restarts when reopened. The [correction review](puzzle-batches/QC-corrections-2026-11-29-to-2026-12-14.md) records the reasons and individual word choices.

## 2026-11-29 — Player feedback on the shipping puzzle

Use familiar words in their ordinary sense. Reject plural answers, past-tense forms, and participles used to make a word fit. Every answer must have a direct and recognizable link to a theme people would actually name. The final should reward solving the five primaries. Review every answer individually.

Use the active underline, solved rows, and revealed letters to show progress. Keep row numbers, solve narration, and final-letter counts off the visible board. Emaad approved publishing the revised board and editorial rules while preserving the published puzzles.

## 2026-11-29 — Retire unattended operation

Emaad turned off the shared OpenClaw setup for Juggle and Sugarcore, including automatic coding, puzzle refills, Sugarcore Git backups, and Telegram reports and commands. Future work starts on request. Puzzle batches use the manual publishing procedure in `puzzle-batches/README.md`. A commit or push requires explicit approval, including a routine content release. This supersedes both October 3 unattended publishing decisions. The editorial standards and protections for published puzzles still apply.

## 2026-11-29 — Future puzzle answers and the player experience

Every future answer must be nonplural in its intended sense, including irregular plurals. The final must have a clear connection to the five primaries and must not appear in the theme. Preserve published history. Full guesses check automatically. Only the authored answer solves a row. Valid alternate words lock correctly positioned letters for the retry, and circled letters are awarded when the row is solved.


## 2026-10-03 (later) — Generate batches only when needed

Do not spend tokens extending the schedule early. The OpenClaw check costs nothing and runs
every few hours, but a worker is launched only when about 7 days of published puzzles remain
(the margin lets one bad night, such as a usage limit or a refused batch, pass without the live
game running out). When due, prepare one batch of 20 and let the gate publish it. This
supersedes the earlier "stay 60 days ahead" target below; everything else in the earlier entry
still stands.

## 2026-10-03 — Juggle runs and publishes itself, indefinitely

Emaad does not approve, commit, or push puzzle batches. Juggle must keep its
schedule from ever running out on its own, in perpetuity, with no human step (the "60 days
ahead" target originally written here is replaced by the later entry above).
This supersedes every earlier "await Emaad's approval to commit or push" rule for
puzzle content.

- Workers prepare and locally validate batches as before. They do not commit or push.
- The OpenClaw publication gate (`C:\Users\hmsla\Documents\Codex\OpenClaw\scripts\juggle_gate.py`,
  outside this repository so a worker cannot weaken it) commits and pushes to `origin/main`
  only when every check passes: contiguous append-only dates, existing entries byte-identical,
  structural rules, uniqueness against history and archive, a written weakest-link critique per
  puzzle, the committed validator, and the full test suite with nothing skipped.
- A worker that is blocked by a failing tool or test must repair the tool or test so that
  it is correct, never by weakening a quality or preservation check, then finish the batch.
  A prepared-but-unpublished batch is not "awaiting approval": validate it, repair what is
  wrong, and let the gate publish it.
- Do not stop to ask Emaad for puzzle publication. Quality is still the product: every rule in
  `juggle-autonomy/PUZZLE_QUALITY_STANDARD.md` applies to every puzzle.
- Application code, gameplay, the retired archive, and published puzzle rows stay out of scope
  for automatic publication.

## 2026-10-02 — Juggle has no players

Nobody currently plays Juggle. Retroactive puzzle changes and deletion of existing
puzzle content are authorized. The save-compatibility migration and owner-approval
gate protect players and saved games that do not exist, so they are not reasons to
avoid a route. Rebuild player-data protection before the game has real players.
