"""Regression coverage for full-row input, old saves, and the editorial cutoff."""
import unittest

from test_storage_resilience import run_js
from validate_puzzles import validate


class PlayerFlowTests(unittest.TestCase):
    setup_game = """
        window.location.search = '?date=2026-10-16';
        init();
        onReady();
        function typeWord(text) {
          for (const ch of text) placeTile(ch);
        }
    """

    def test_share_numbers_the_played_puzzle_and_links_to_that_same_date(self):
        actual = run_js("""
            function sharedResult(date) {
              window.location.search = '?date=' + date;
              init();
              Timer.elapsed = 42000;
              return getShareText(Timer.format());
            }
            JSON.stringify({
              first: sharedResult('2026-10-02'),
              school: sharedResult('2026-11-29'),
              fallback: sharedResult('2099-01-01'),
              lastDate: PUZZLE_PUBLISHING_RANGE.end,
              count: Object.keys(PUZZLES).length,
            });
        """)
        base = 'https://playjuggle.github.io/?date='
        self.assertEqual(actual['first'], 'Juggle #1 · Home Office · 0:42\n' + base + '2026-10-02')
        self.assertEqual(actual['school'], 'Juggle #59 · School Supplies · 0:42\n' + base + '2026-11-29')
        result, link = actual['fallback'].split('\n')
        self.assertTrue(result.startswith(f"Juggle #{actual['count']} · "))
        self.assertEqual(link, base + actual['lastDate'])

    def test_share_keeps_hidden_time_and_legacy_answer_spoilers_private(self):
        actual = run_js("""
            window.location.search = '?date=2026-11-01';
            init();
            Timer.hidden = true;
            S.hardMode = true;
            S.hintsUsed = 2;
            JSON.stringify(getShareText('0:42'));
        """)
        self.assertEqual(actual, 'Juggle #31\nhttps://playjuggle.github.io/?date=2026-11-01')

    def test_switching_rows_resumes_at_blank_and_last_slot_wraps_to_first_blank(self):
        actual = run_js(self.setup_game + """
            typeWord('SH');
            selectWord(1);
            typeWord('TOW');
            selectWord(0);
            const resume = S.cursor;
            onSlotClick(0, 5); typeWord('S');
            const wrap = S.cursor;
            typeWord('EET');
            JSON.stringify({resume, wrap, solved:S.words[0].solved, active:S.activeWord,
                            nextCursor:S.cursor, kept:S.words[1].guess.join('')});
        """)
        self.assertEqual(actual, dict(resume=2, wrap=2, solved=True, active=1, nextCursor=3, kept='TOW'))

    def test_backspace_after_wrapping_deletes_the_last_tile(self):
        actual = run_js(self.setup_game + """
            onSlotClick(0, 5); typeWord('S');
            const wrap = S.cursor;
            doBackspace();
            JSON.stringify([wrap, S.cursor, S.words[0].guess.join('')]);
        """)
        self.assertEqual(actual, [0, 5, ''])

    def test_alternate_locks_only_right_positions_then_advances_on_last_letter(self):
        actual = run_js(self.setup_game + """
            typeWord('SHEETS');
            typeWord('LOWEST');
            const before = {
              guess: S.words[1].guess.slice(),
              locks: S.words[1].confirmed.slice(),
              bonus: S.final.bonusLetters.filter(Boolean),
              cursor: S.cursor
            };
            loadState();
            typeWord('TLSREMOTEHANGERMIRROR');
            const bank = S.final.bonusLetters.slice().sort().join('');
            Timer.hidden = true;
            saveSettings();
            typeWord('RESORT');
            handleSubmit();
            JSON.stringify({ before, bank, solved: S.final.solved, hidden: loadSettings().timerHidden,
              finishes: __fetchCalls.filter(c => JSON.parse(c.opts.body).event === 'finish').length });
        """)
        self.assertEqual(actual['before'], {
            'guess': [None, 'O', 'W', 'E', None, None],
            'locks': [False, True, True, True, False, False], 'bonus': [], 'cursor': 0})
        self.assertEqual(actual['bank'], 'EORRST')
        self.assertTrue(actual['solved'] and actual['hidden'])
        self.assertEqual(actual['finishes'], 1)

    def test_unknown_word_keeps_only_existing_hint_and_last_hint_advances(self):
        actual = run_js(self.setup_game + """
            giveHint();
            typeWord('STEEH');
            const retry = S.words[0].guess.slice();
            for (let i=0; i<5; i++) giveHint();
            JSON.stringify({retry, invalid:S.invalidAttempts, active:S.activeWord});
        """)
        self.assertEqual(actual, {'retry': ['S', None, None, None, None, None], 'invalid': 1, 'active': 1})

    def test_archive_fallback_uses_source_date_and_reset_targets_requested_key(self):
        actual = run_js("""
            const end = PUZZLE_PUBLISHING_RANGE.end;
            window.location.search = '?date=' + end;
            init(); onReady(); placeTile(S.words[0].scrambled[0]);
            const key = puzzleStorageKey();
            const placed = S.words[0].guess.join('');
            window.location.search = '?reset=1&date=2099-01-01';
            localStorage.setItem('juggle_puzzle_2099-01-01', 'old fallback');
            init();
            JSON.stringify({sameKey:puzzleStorageKey() === key, label:isArchive(),
              progress:S.words[0].guess.join('') === placed, date:todayKey() === end,
              removed:localStorage.getItem('juggle_puzzle_2099-01-01') === null});
        """)
        self.assertTrue(all(actual.values()), actual)

    def test_corrupt_final_bank_repairs_in_place_and_valid_shuffle_survives(self):
        actual = run_js(self.setup_game + """
            typeWord('SHEETSTOWELSREMOTEHANGERMIRROR');
            S.final.bonusLetters = [...'OEEOTS'];
            S.final.guess = ['R', 'E', null, null, null, null];
            S.final.confirmed[1] = true;
            saveState();
            loadState();
            const repaired = JSON.parse(localStorage.getItem(puzzleStorageKey())).final;
            S.final.bonusLetters.reverse();
            const shuffle = S.final.bonusLetters.join('');
            saveState(); loadState();
            JSON.stringify({bank:repaired.bonusLetters.slice().sort().join(''), guess:repaired.guess,
              locked:repaired.confirmed[1], shufflePreserved:S.final.bonusLetters.join('') === shuffle});
        """)
        self.assertEqual(actual, {'bank':'EORRST', 'guess':['R','E',None,None,None,None],
                                  'locked':True, 'shufflePreserved':True})


class EditorialTests(unittest.TestCase):
    @staticmethod
    def rules(theme, row, day='2026-11-05'):
        entries = [dict(date=day, theme=theme, row=row)]
        return {d.rule for d in validate({'start':day,'end':day}, entries)}

    def test_final_in_title_and_regular_and_irregular_plurals(self):
        row = 'ZEBRAS, LARVAE, TUMBLE, CITRUS, SOURCE, SIGNAL'
        self.assertIn('final-in-theme', self.rules('A Sig-nal at Dawn', row))
        self.assertIn('plural-review', self.rules('At Dawn', row))
        self.assertIn('plural-review', self.rules('At Dawn', row.replace('ZEBRAS','ORATOR')))
        self.assertNotIn('plural-review', self.rules('At Dawn', row.replace('ZEBRAS','ORATOR').replace('LARVAE','POTTER')))
        self.assertNotIn('plural-review', self.rules('At Dawn', row, '2026-11-04'))

    def test_past_forms_including_final_and_historical_cutoff(self):
        row = 'PADDED, CAUGHT, STATUE, STRING, SEABED, THROWN'
        for word in ('PADDED', 'CAUGHT', 'THROWN'):
            only = ', '.join(w if w == word else 'FABRIC' for w in row.split(', '))
            self.assertIn('past-form', self.rules('Example', only, '2026-12-15'))
            self.assertNotIn('past-form', self.rules('Example', only, '2026-12-14'))
        base = 'EXCEED, SEABED, GROUND, SACRED, SOURCE, SIGNAL'
        self.assertNotIn('past-form', self.rules('Example', base, '2026-12-15'))
        self.assertIn('editorial-vocabulary', self.rules('Example', base.replace('SOURCE', 'MAILER'), '2026-12-15'))
