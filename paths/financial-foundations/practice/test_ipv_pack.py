import unittest
from decimal import Decimal as D
from ipv_pack import pack, rows


class PackTests(unittest.TestCase):
    def setUp(self):
        self.data = rows()
        self.pack = pack(self.data)

    def test_scope_leaves_out_the_excluded_position(self):
        self.assertEqual((self.pack['population'], self.pack['in_scope']), (10, 9))
        self.assertEqual(self.pack['excluded'], ['P09'])
        self.assertEqual(self.pack['value_in_scope'], D(495))

    def test_status_counts_values_and_shares(self):
        status = self.pack['by_status']
        self.assertEqual([status[s]['count'] for s in ('verified', 'proxy', 'unverified')], [6, 1, 2])
        self.assertEqual([status[s]['value'] for s in ('verified', 'proxy', 'unverified')], [D(415), D(40), D(40)])
        self.assertEqual(self.pack['share_of_value'], {'verified': D('83.8'), 'proxy': D('8.1'), 'unverified': D('8.1')})

    def test_count_and_value_coverage_differ(self):
        self.assertEqual(self.pack['coverage_count'], (7, D('77.8')))
        self.assertEqual(self.pack['coverage_value'], (D(455), D('91.9')))

    def test_ageing_and_largest_difference(self):
        self.assertEqual(self.pack['ageing'], {'0 to 30 days': ['P07'], '31 to 90 days': ['P05', 'P10'],
                                               'over 90 days': ['P08']})
        self.assertEqual(self.pack['largest_difference'], 'P10')

    def test_an_unknown_status_is_rejected(self):
        broken = [dict(r) for r in self.data]
        broken[0]['EvidenceStatus'] = 'ok'
        with self.assertRaises(ValueError):
            pack(broken)


if __name__ == '__main__':
    unittest.main()
