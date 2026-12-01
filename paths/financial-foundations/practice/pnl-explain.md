# Explain one day's P&L

A swap book lost USD 116,800 today. Use yesterday's risk and today's market move to explain it.

| Input | Value |
| --- | --- |
| PV01 at yesterday's close | −25,000 USD per 1 bp rise |
| Parallel rate move today | +5 bp |
| Gamma | +40 USD per bp squared |
| Carry, from one day passing | +3,000 |
| P&L on a trade booked today | +8,000 |
| Change in the bid-offer reserve | −2,000 |

## On paper first

1. Work out the rates delta line: PV01 × move.
2. Work out the gamma line: one half × gamma × move squared.
3. Add the delta, gamma, carry, new trade and reserve lines to get the explained P&L.
4. Subtract the explained P&L from the actual P&L to get the unexplained.
5. The illustrative tolerance is the larger of USD 5,000 and 5% of the actual P&L. Is the unexplained within it?
6. Now suppose the risk system reports PV01 per 1% move, which is 100 bp, and the explain uses it as if it were per bp. What happens?

## Expected results

- Rates delta is −125,000, and gamma is +500.
- Explained P&L is −115,500, and the unexplained is −1,300, which is 1.1% of the actual P&L.
- The tolerance is 5,840, so the result is within tolerance.
- With the unit error, the delta line is −12,500,000 and the unexplained is enormous. A sudden residual many times the size of the book's P&L usually means a unit or scaling error, not a market event.

## Wrong answers to avoid

- **"Put the −1,300 into carry so the explain balances."** That hides the residual the control exists to find.
- **"Use today's PV01."** The move happened from yesterday's close, so yesterday's sensitivities explain it.
- **"The reserve change is part of the market move."** It is a separate cause, and it gets its own line.

## Optional Python check

```
python pnl_explain.py
python -m unittest -v test_pnl_explain.py
```

The script prints both cases. Four tests pass.
