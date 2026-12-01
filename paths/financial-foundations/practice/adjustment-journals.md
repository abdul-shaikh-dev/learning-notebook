# Post a valuation reserve to the ledger

This exercise uses a long asset with a valuation reserve. The reserve engine gives the required closing balance at each month-end:

| Month-end | Required reserve |
| --- | --- |
| January | 40,000 |
| February | 55,000 |
| March | 30,000 |

An increase in the reserve debits trading P&L and credits the reserve account. The reserve account is a contra-asset, so it reduces the asset's carrying value. A decrease is the opposite entry, called a release.

## On paper first

1. Write the journals for the auto-reversing style. Book the full balance at each month-end, and reverse it on the first day of the next month.
2. Write the journals for the incremental style. Book only the movement from the previous balance.
3. For each style, work out the reserve balance and the P&L for each month. They should match.
4. Remove the February 1 reversal from the first style. What is the reserve at the end of February?
5. In the second style, book February as 55,000 instead of the 15,000 movement. What is the reserve now?

## Expected results

- Both styles give a reserve of 40,000, 55,000 and 30,000.
- Both styles give P&L of −40,000, −15,000 and +25,000.
- The auto-reversing style has five journals, and the incremental style has three.
- Both mistakes give 95,000 at the end of February. That is 40,000 too much. The sub-ledger still says 55,000, so reconciling the sub-ledger to the general ledger finds the break.

## Wrong answers to avoid

- **"The March P&L is −30,000."** That is the closing balance, not the movement. The reserve fell by 25,000, so March has a 25,000 gain.
- **"Delete the duplicate journal."** A posted journal is never deleted. Post a reversal that references it, then book the correct amount.
- **"The style decides the P&L."** Both styles give the same P&L. Only the journal history differs.

## Optional Python check

```
python adjustment_journals.py
python -m unittest -v test_adjustment_journals.py
```

The script prints both styles and the missed-reversal case. Five tests pass. The script is a teaching model with two accounts. It is not a ledger.
