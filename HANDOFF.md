# Juggle maintenance handoff

## Current handoff · retire unattended operation

Emaad approved the player and editorial release, followed by a separate change to retire the shared OpenClaw setup for Juggle and Sugarcore. Release `a80fce7` is on `main`. The operating goal is to maintain Juggle on request and keep the daily game playable with the laptop turned off.

Turn off the shared watchdog, scheduler, Telegram channel, and worker launches. Replace active supervisor instructions with the manual append-only publishing procedure. Keep puzzle data, player code, credentials, and project history intact during this change.

Verify Windows task state, gateway processes and listener, job and channel settings, and Codex schedules. Exercise the manual batch checker and apply step in a temporary copy, the full tests, the live validator, the retired entry points, and `git diff --check`. Verify the approved site files and an end-to-end browser solve at the public URL.

Completed November 29. The Windows task is disabled, the gateway port has zero listeners, and the process inventory found zero OpenClaw workers. All eight gateway jobs are disabled, both project stop flags are set, and all three Codex schedules are paused. The gateway configuration disables cron, Telegram, its owner-command plugin, and its phone route.

Manual replay of the November 25 batch against its predecessor in a temporary checkout file reproduced the full published calendar. Both batch commands returned zero errors and warnings. The validator checked 74 entries, all 107 tests passed with Python outside OpenClaw, and the diff passed its whitespace check. The retired status command reported manual mode and the old builder refused to launch. The six public site files matched release `a80fce7` after normalizing line endings. All twelve Chromium and WebKit playthroughs passed at the public URL.

## Previous player release record

**Status** Implemented and tested locally. Codex is the sole implementation worker and reviewer. The independent OpenClaw gate published only daily content.

## Player acceptance

A complete row checks on the sixth typed or tapped letter. An exact answer immediately advances. A valid alternate keeps correct-position letters and clears the open spaces. An unknown word keeps earlier locks only. Circled letters are earned on solving a primary. Existing correct banks, including shuffles, are retained. Legacy banks with duplicated awards are repaired from solved rows while retaining legal final guesses.

Missing and shared past dates use the source date for display, progress, and sharing. The original per-date reset target and save fingerprints are preserved. First play starts in one action with optional settings and help. Native dialogs contain focus, Escape closes them, Tab navigates controls, and arrow keys navigate the board. The solved word leads results. Timer visibility persists through completion, and the dated share text omits answers and hidden times.

## Calendar and editorial acceptance

The publication checkout is clean. OpenClaw published November 5–24 and November 25–December 14 at b6453e6 and d46caa0. Both gate runs confirmed the public file. All 40 new puzzles were individually reviewed for nonplural answers, the connection to the final, and title disclosure. Historical puzzle rows were preserved. The laptop runner now handles overdue schedules; its prepared-only mode uses the established publication gate without invoking a worker. The status display reads the pushed schedule. The generation prompt enforces the new rules, and this worktree adds validator checks and the canonical editorial policy.

## Validation

Run the puzzle validator, full Python unittest discovery, JavaScript syntax check, git diff --check, and review the changed-file list. Exercise automated browser play with isolated storage and network in Chromium and WebKit at 320×568, 375×667, 390×844, 430×932, 667×375, and 1024×768. Verify repeated touch deletion, keyboard retries, modal focus, reload, results, sharing, archive identity, and rotation at enlarged text sizes. Trusted publication separately ran its original 102 tests on each batch.

Physical iPhone Safari, Android Chrome, and real mobile toolbar and on-screen keyboard behavior require device observation. Emaad approved publishing the application and validator on November 29.
Accepted locally on November 29. The validator reported 74 entries, zero errors and zero warnings. All 107 tests passed. JavaScript syntax and git diff --check passed. All 12 Chromium/WebKit viewport playthroughs passed, including held third-party assets at 320px, consecutive touch deletions at 375px, 4× CPU throttling in the 375px Chromium run, and orientation changes with 200% root text at 320px and 390px.
