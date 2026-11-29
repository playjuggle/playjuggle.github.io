# Show the daily puzzle on the Results card

Emaad wants the daily Juggle logo at the top, the theme as the heading, and the played puzzle's number in the details where the solved notice used to appear. Use the same numbering as Share. Keep the timer preference, hint count, and available actions.

Verify a fresh finish, reopening Results after reload, an archive fallback, and an enlarged or narrow phone layout in Chromium and WebKit. Check the dialog's accessible name and details, the logo colors, and the share payload. Run Python test discovery, `node --check main.js`, and `git diff --check`. Verify the deployed card if publication is approved.

Emaad specified the exact wording “Puzzle #X” and approved publication after testing. All 114 repository tests passed along with the syntax and whitespace checks. Chromium and WebKit verified Puzzle #59 after the final answer, from View Results, from See Results on reload, and on returning from Achievements. The archive fallback showed Puzzle #74 with the timer hidden. Both engines passed the 320-pixel layout check at 150% text size and produced the approved compact share text.
