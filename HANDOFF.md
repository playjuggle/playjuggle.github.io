# Recover the daily puzzle schedule

**Status** Active. Codex owns implementation and review.

The live schedule expired November 4. Restore the continuous calendar in independently validated batches of at most twenty. Each new entry needs five familiar singular answers, a connected six-letter payoff absent from the title, and a written weakest-link critique. Preserve every published entry and the archive. The independent OpenClaw gate owns publication. Keep game UI work outside the publication checkout.

Check each candidate with scripts/manage_puzzle_batch.py check and apply. Run scripts/validate_puzzles.py, python -m unittest discover -s scripts, and git diff --check. Check the gate and live schedule separately. Repair the expired-runway handling and operator status without altering publication safeguards.
November 5–24 prepared. The local batch check, apply and schedule validation all reported zero errors and warnings. All 102 tests passed. The operator runner now accepts an expired schedule. The second contiguous batch must cover today and restore the forward buffer.
