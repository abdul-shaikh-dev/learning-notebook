# Read a monthly IPV results pack

`ipv-results.csv` holds one month's IPV results for ten positions. Each row has the position's value in USD millions, its evidence status and, if an exception is open, the exception's age in days and any measured difference.

| Status | Meaning |
| --- | --- |
| verified | Usable independent evidence exists for the same instrument. A difference may still be under investigation. |
| proxy | Evidence comes from a comparable instrument |
| unverified | No usable independent evidence this month |
| excluded | Out of scope, with a recorded reason |

## On paper first

1. Remove the excluded position. Count the positions in scope and add their value.
2. For each status, count the positions and add their value. Work out each status's share of the in-scope value.
3. Work out coverage, counting verified and proxy, by count and by value.
4. Group the open exceptions by age: 0 to 30 days, 31 to 90 days, and over 90 days.
5. Write the three findings you would escalate, with the reason for each.

## Expected results

- 9 positions in scope, worth USD 495m. P09 is excluded because it matured on the valuation date.
- Verified: 6 positions, USD 415m, 83.8%. Proxy: 1 position, USD 40m, 8.1%. Unverified: 2 positions, USD 40m, 8.1%.
- Coverage is 7 of 9 positions by count, which is 77.8%, and USD 455m of 495m by value, which is 91.9%.
- Open exceptions: P07 is in the 0 to 30 day group, P05 and P10 are in the 31 to 90 day group, and P08 is over 90 days.

## Findings worth escalating

1. P08 has had no usable evidence for 95 days. That is a structural gap, and it needs an owner and a plan, not another month of "unverified".
2. P10 has the largest open difference, +USD 0.9m, open for 35 days. It needs a decision: correct the mark, book an adjustment, or show that the mark is right.
3. Value coverage of 91.9% looks strong, but by count 2 of 9 positions are unverified. Both are credit or equity positions, so check whether a source for those asset classes has stopped working.

## Optional Python check

```
python ipv_pack.py
python -m unittest -v test_ipv_pack.py
```

The script prints the figures above. Five tests pass.
