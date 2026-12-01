"""Post a valuation reserve to the ledger in two styles and prove they agree.

A long asset carries a valuation reserve (a deduction). At each month-end the reserve engine supplies the
required closing balance. Two common posting styles reach that balance:

- auto-reversing: book the full balance at month-end and reverse it on the first day of the next period;
- incremental: book only the movement from the previous balance.

Both give the same balance and the same P&L for each period. They give different journal histories, and they
fail differently when a step is missed. Amounts are in whole currency units; Decimal keeps the arithmetic exact.

Run: python adjustment_journals.py
"""
from decimal import Decimal as D

PNL = 'Trading P&L - valuation adjustments'
RESERVE = 'Valuation reserve (contra-asset)'


def journal(journal_id, period, kind, amount, reverses=None):
    """One balanced journal. A positive amount increases the reserve: debit P&L, credit the reserve."""
    amount = D(amount)
    debit, credit = (PNL, RESERVE) if amount >= 0 else (RESERVE, PNL)
    return {'id': journal_id, 'period': period, 'kind': kind, 'reverses': reverses,
            'lines': [(debit, abs(amount), D(0)), (credit, D(0), abs(amount))]}


def auto_reversing(closing):
    """closing: list of (period, required balance). Book each balance at month-end; reverse it in the next period."""
    journals, previous = [], None
    for i, (period, balance) in enumerate(closing):
        if previous:
            journals.append(journal(f'R{i}', period, 'reversal', -previous['amount'], reverses=previous['id']))
        booked = journal(f'B{i + 1}', period, 'month-end', balance)
        journals.append(booked)
        previous = {'id': booked['id'], 'amount': D(balance)}
    return journals


def incremental(closing):
    """Book only the movement from the previous closing balance."""
    journals, before = [], D(0)
    for i, (period, balance) in enumerate(closing):
        journals.append(journal(f'M{i + 1}', period, 'movement', D(balance) - before))
        before = D(balance)
    return journals


def balanced(journals):
    return all(sum(d for _, d, _ in j['lines']) == sum(c for _, _, c in j['lines']) for j in journals)


def reserve_balance(journals, up_to):
    """Credit balance of the reserve account after every journal in periods up to and including up_to."""
    return sum(c - d for j in journals if j['period'] <= up_to for account, d, c in j['lines'] if account == RESERVE)


def pnl(journals, period):
    """Signed P&L of the period: credits to P&L are gains, debits are losses."""
    return sum(c - d for j in journals if j['period'] == period for account, d, c in j['lines'] if account == PNL)


def drop(journals, journal_id):
    """The same journals with one missing, to show what a failed posting does."""
    return [j for j in journals if j['id'] != journal_id]


CLOSING = [('2026-01', 40000), ('2026-02', 55000), ('2026-03', 30000)]

if __name__ == '__main__':
    for name, style in (('Auto-reversing', auto_reversing), ('Incremental', incremental)):
        journals = style(CLOSING)
        print(f'{name}: {len(journals)} journals, balanced: {balanced(journals)}')
        for period, _ in CLOSING:
            print(f'  {period}: reserve {reserve_balance(journals, period):>7,}  P&L {pnl(journals, period):>+8,}')
    broken = drop(auto_reversing(CLOSING), 'R1')
    print(f'Missed February reversal: February reserve {reserve_balance(broken, "2026-02"):,}')
