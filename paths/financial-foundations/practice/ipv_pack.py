"""Build the coverage and ageing figures of a monthly IPV results pack from one month's rows.

Each row is a position with its value, its evidence status (verified, proxy, unverified or excluded) and, when an
exception is open, its age in days and any measured difference. Excluded positions leave both coverage measures.
Run: python ipv_pack.py
"""
import csv
from decimal import Decimal as D
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATUSES = ('verified', 'proxy', 'unverified')
AGES = (('0 to 30 days', 0, 30), ('31 to 90 days', 31, 90), ('over 90 days', 91, None))


def rows(path=HERE / 'ipv-results.csv'):
    with open(path, encoding='utf-8', newline='') as source:
        return list(csv.DictReader(source))


def pct(part, whole):
    return (D(part) * 100 / D(whole)).quantize(D('0.1'))


def pack(data):
    scope = [r for r in data if r['EvidenceStatus'] != 'excluded']
    if any(r['EvidenceStatus'] not in STATUSES for r in scope):
        raise ValueError('Unknown evidence status')
    total = sum(D(r['ValueUSDm']) for r in scope)
    by_status = {s: {'count': sum(r['EvidenceStatus'] == s for r in scope),
                     'value': sum((D(r['ValueUSDm']) for r in scope if r['EvidenceStatus'] == s), D(0))}
                 for s in STATUSES}
    covered = [s for s in STATUSES if s != 'unverified']
    count_covered = sum(by_status[s]['count'] for s in covered)
    value_covered = sum(by_status[s]['value'] for s in covered)
    open_items = [r for r in scope if r['ExceptionDays']]
    ageing = {label: sorted(r['PositionId'] for r in open_items
                            if low <= int(r['ExceptionDays']) and (high is None or int(r['ExceptionDays']) <= high))
              for label, low, high in AGES}
    return {
        'population': len(data), 'excluded': [r['PositionId'] for r in data if r['EvidenceStatus'] == 'excluded'],
        'in_scope': len(scope), 'value_in_scope': total, 'by_status': by_status,
        'share_of_value': {s: pct(by_status[s]['value'], total) for s in STATUSES},
        'coverage_count': (count_covered, pct(count_covered, len(scope))),
        'coverage_value': (value_covered, pct(value_covered, total)),
        'ageing': ageing,
        'largest_difference': max((r for r in open_items if r['DifferenceUSDm']),
                                  key=lambda r: abs(D(r['DifferenceUSDm'])))['PositionId'],
    }


if __name__ == '__main__':
    p = pack(rows())
    print(f"{p['population']} positions, {len(p['excluded'])} excluded, {p['in_scope']} in scope, "
          f"USD {p['value_in_scope']}m")
    for s in STATUSES:
        print(f"  {s:<10} {p['by_status'][s]['count']}  USD {p['by_status'][s]['value']}m  {p['share_of_value'][s]}%")
    print(f"Coverage including proxy: {p['coverage_count'][0]} of {p['in_scope']} by count "
          f"({p['coverage_count'][1]}%), USD {p['coverage_value'][0]}m by value ({p['coverage_value'][1]}%)")
    for label, ids in p['ageing'].items():
        print(f"  {label:<14} {len(ids)}  {', '.join(ids)}")
    print(f"Largest open difference: {p['largest_difference']}")
