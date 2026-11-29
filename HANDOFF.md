# Word choice and out-of-order play

The November 29 playtest identified two failures. The shipping puzzle used inflections and loose associations, and selecting or solving rows added text that repeated the board. The previous editorial record even defended WEIGHT while overlooking MAILER, STRING, PADDED, and PACKED.

## Scope

Revise the editorial standard and the manual batch review, add repeatable form checks to candidate validation, and review the published November 29–December 14 schedule under the new standard. Record examples and decisions before publication. Preserve published rows, puzzle identity, and player saves.

Remove visible active-row labels, solved narration, and final-letter counts. Use the board for solve, collection, selection, and retry feedback. Preserve accessible feedback, hard mode, automatic checking, and deliberate slot selection. Support skipping a row, coming back to its next blank, and filling slots from the middle on touch or keyboard.

## Verify

Run the schedule validator, Python test discovery, JavaScript syntax checks, and `git diff --check`. Exercise touch and keyboard input in Chromium and WebKit, including a skipped row, an alternate word, reduced motion, final unlock, and reload. Compare row and tile positions across selection and validation. Review the final diff and Git status.

## Acceptance

All 111 tests passed. The schedule validator returned zero structural errors and warnings for 74 published entries. The separate editorial review held the November 29 puzzle and all 15 remaining dates. JavaScript syntax and diff whitespace checks passed. The release diff contains no published puzzle or save-format changes.

Chromium and WebKit passed at 320×568, 375×667, 390×844, 430×932, 667×375, and 1024×768. At 375px both engines exercised solving the second shipping row first, checking the circled letter, reloading, and finishing the partially filled first row. Hard mode retained its row order. A test exposed a three-pixel jump on the first collected letter. A fixed line height for the final prompt eliminated the shift. Physical handset testing is still open.

Emaad approved publishing the board and editorial changes with the scheduled answers intact.
