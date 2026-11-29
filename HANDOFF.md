# Shorten the result shared to Messages

Emaad approved publishing a compact result after testing. Put the game name, the played puzzle's one-based number, its theme, and the visible solve time on a single line, followed by the existing link to that puzzle. October 2, the first playable puzzle, is #1. Replacements for a date share its number. Preserve the existing hidden-timer preference and spoiler protection on older titles.

Check the exact native-share, clipboard and manual-copy strings, including a reopened result and an archive fallback. Confirm the first date, November 29 and the last scheduled date use their chronological numbers. Run the player-flow tests, full Python suite, JavaScript syntax and Git whitespace checks. Verify the public share payload after publishing.

All 10 player-flow tests and all 114 repository tests passed. The numbering checks covered #1, #59 and a fallback to the last scheduled puzzle, currently #74. Chromium and WebKit captured the exact two-line message from Share and both copy paths, including from a reopened save. The checks intercepted the browser APIs without sending a message. `node --check main.js` and `git diff --check` passed.
