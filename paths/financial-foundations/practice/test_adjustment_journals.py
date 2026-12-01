import unittest
from decimal import Decimal as D
from adjustment_journals import (CLOSING, auto_reversing, balanced, drop, incremental, journal, pnl,
                                 reserve_balance)

PERIODS = [period for period, _ in CLOSING]


class PostingStyleTests(unittest.TestCase):
    def test_both_styles_reach_the_same_balances_and_pnl(self):
        for style in (auto_reversing, incremental):
            journals = style(CLOSING)
            self.assertTrue(balanced(journals))
            self.assertEqual([reserve_balance(journals, p) for p in PERIODS], [D(40000), D(55000), D(30000)])
            self.assertEqual([pnl(journals, p) for p in PERIODS], [D(-40000), D(-15000), D(25000)])

    def test_histories_differ(self):
        self.assertEqual(len(auto_reversing(CLOSING)), 5)
        self.assertEqual(len(incremental(CLOSING)), 3)

    def test_each_reversal_cancels_the_journal_it_names(self):
        journals = auto_reversing(CLOSING)
        by_id = {j['id']: j for j in journals}
        reversals = [j for j in journals if j['kind'] == 'reversal']
        self.assertEqual(len(reversals), 2)
        for r in reversals:
            original = by_id[r['reverses']]
            self.assertEqual(reserve_balance([original, r], '9999'), 0)

    def test_a_missed_reversal_double_counts(self):
        broken = drop(auto_reversing(CLOSING), 'R1')
        self.assertEqual(reserve_balance(broken, '2026-02'), D(95000))

    def test_booking_the_balance_as_a_movement_double_counts(self):
        journals = incremental(CLOSING)
        journals[1] = journal('M2', '2026-02', 'movement', 55000)
        self.assertEqual(reserve_balance(journals, '2026-02'), D(95000))
        self.assertEqual(reserve_balance(journals, '2026-02') - dict(CLOSING)['2026-02'], D(40000))


if __name__ == '__main__':
    unittest.main()
