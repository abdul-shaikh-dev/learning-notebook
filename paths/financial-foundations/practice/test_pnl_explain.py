import unittest
from decimal import Decimal as D
from pnl_explain import DAY, explain


class ExplainTests(unittest.TestCase):
    def test_lines_and_residual(self):
        r = explain(DAY)
        self.assertEqual(r['lines']['rates delta'], D(-125000))
        self.assertEqual(r['lines']['rates gamma'], D(500))
        self.assertEqual(r['explained'], D(-115500))
        self.assertEqual(r['unexplained'], D(-1300))
        self.assertEqual(r['share'], D('1.1'))
        self.assertEqual(r['status'], 'within tolerance')

    def test_lines_add_back_to_actual(self):
        r = explain(DAY)
        self.assertEqual(r['explained'] + r['unexplained'], DAY['actual'])

    def test_unit_error_breaks_the_explain(self):
        r = explain(DAY, pv01_scale=D(100))
        self.assertEqual(r['lines']['rates delta'], D(-12500000))
        self.assertEqual(r['status'], 'investigate')

    def test_tolerance_is_the_larger_of_floor_and_share(self):
        self.assertEqual(explain(DAY)['tolerance'], D(5840))
        small = dict(DAY, actual=D(-20000))
        self.assertEqual(explain(small)['tolerance'], D(5000))


if __name__ == '__main__':
    unittest.main()
