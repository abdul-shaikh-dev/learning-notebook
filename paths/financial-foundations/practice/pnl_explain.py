"""Explain one day's P&L for a swap book from its sensitivities, and measure what is left unexplained.

Risk-based explain: each sensitivity from yesterday's close times today's move in its input, plus a second-order
gamma term, plus lines for carry, new trades and reserve changes. The unexplained is the actual P&L minus the sum.
The illustrative tolerance is the larger of a money floor and a share of the actual P&L.
Run: python pnl_explain.py
"""
from decimal import Decimal as D

DAY = {
    'actual': D(-116800),
    'pv01': D(-25000),   # USD per 1 bp rise, from yesterday's close
    'move_bp': D(5),
    'gamma': D(40),      # USD per bp squared
    'carry': D(3000),
    'new_trades': D(8000),
    'reserve_change': D(-2000),
}
FLOOR, SHARE = D(5000), D('0.05')


def explain(day, pv01_scale=D(1)):
    """pv01_scale models a unit error: 100 means a PV01 quoted per 1% was used as if it were per bp."""
    lines = {
        'rates delta': day['pv01'] * pv01_scale * day['move_bp'],
        'rates gamma': D('0.5') * day['gamma'] * day['move_bp'] ** 2,
        'carry': day['carry'],
        'new trades': day['new_trades'],
        'reserve change': day['reserve_change'],
    }
    explained = sum(lines.values())
    unexplained = day['actual'] - explained
    tolerance = max(FLOOR, SHARE * abs(day['actual']))
    return {'lines': lines, 'explained': explained, 'unexplained': unexplained, 'tolerance': tolerance,
            'share': (abs(unexplained) * 100 / abs(day['actual'])).quantize(D('0.1')),
            'status': 'within tolerance' if abs(unexplained) <= tolerance else 'investigate'}


if __name__ == '__main__':
    for label, scale in (('Correct units', D(1)), ('PV01 per 1% used as per bp', D(100))):
        r = explain(DAY, scale)
        print(label)
        for name, amount in r['lines'].items():
            print(f'  {name:<15} {amount:>+12,.0f}')
        print(f"  explained       {r['explained']:>+12,.0f}\n  actual          {DAY['actual']:>+12,.0f}")
        print(f"  unexplained     {r['unexplained']:>+12,.0f}  {r['share']}% of actual, {r['status']}")
