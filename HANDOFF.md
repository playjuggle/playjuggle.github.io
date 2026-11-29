# Correct the typing outline and the November 29–December 14 puzzles

Emaad requested corrections to the board outline and to the shipping puzzle and 15 entries held in the November 29 calendar review. Those published dates may be replaced. Emaad approved occasional older words to improve the puzzles and approved a commit and push after validation. Preserve the calendar range and every other puzzle.

Reproduce the focus outline after the first keyboard entry. Suppress it on the board focus target and keep the active slot and focus indicators on individual controls. Review every new theme, primary, and final under the puzzle quality standard. Record the words, weakest clue, competing final, reuse decisions, and why the published dates changed. Preserve per-date save invalidation and overall statistics.

Validate the corrected subset as new candidates, run the full schedule validator and Python suite, check JS syntax and Git whitespace, compare the surrounding schedule against HEAD, and exercise all 16 dated puzzles and focus styling in Chromium and WebKit. Check the live release after publishing.

## Local acceptance evidence

- The unmodified board drew a two-pixel solid ring on the first typed character in Chromium and WebKit. On the corrected board the computed outline style was `none` while the board held focus. Tab moved to a button with a solid focus ring. Both engines completed all 16 dated games through keyboard entry at 414 × 896.
- Chromium at 1280 × 900 and WebKit at 375 × 667 loaded a real November 29 save made with the previous release after entering WE. Each showed the correction notice once, retained another date's save and the global statistics, and restored a new partial Stone Carving game after reload with a visible active slot.
- `scripts/validate_puzzles.py` reported 74 entries, zero errors and eight approved primary-word reuse warnings. The 16 corrected entries passed together in candidate mode with zero diagnostics. All 96 answers in the batch are distinct. The [editorial record](puzzle-batches/QC-corrections-2026-11-29-to-2026-12-14.md) includes the historical reuse decisions.
- `python -m unittest discover -s scripts -p 'test_*.py'` passed all 112 tests. `node --check main.js`, `node --check puzzles.js` and `git diff --check` passed. A line comparison against `2f5e9e0` found exactly 16 changed puzzle rows. All 58 other entries, the date order, and the publishing range were preserved.
