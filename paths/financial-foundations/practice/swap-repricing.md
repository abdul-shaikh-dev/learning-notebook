# From a fixed cash flow to a floating-leg swap

This is an optional extension after the curve investigation. Work on paper or in a spreadsheet first. Python 3.14+ is optional. Everything is made up. This example teaches input attribution. It is not a production pricing model, and it does not tell you to post a correction.

See the [visual map of forecast and discount dependencies](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/financial-foundations/market-data-and-the-model-underneath) in the notebook. The text flow below is a portable version for readers who cannot render the diagram.

## Contract before calculation

Our bank receives floating interest and pays 4% fixed on EUR 1,000,000. Two future payments each use a supplied half-year accrual fraction of 0.5. Both rates are still unfixed in the first scenario. The principal is **not exchanged**. This contract is simplified on purpose, so it has no spread, fee, collateral cash flow or accrued-interest adjustment.

For each payment, use these formulas:

- floating cash = notional × accrual × projected rate
- fixed cash = notional × accrual × fixed rate

Signed net cash is floating minus fixed. Discount each signed net payment and add the results. Rates are decimals, so 3% is 0.03.

```text
contract + forecast input → projected interest → signed net payment
                                                    × discount factor
                                                    ↓
                                               present value
```

| Payment | Accrual | FO forward | Independent forward | FO factor | Independent factor |
|---|---:|---:|---:|---:|---:|
| 1 | 0.5 | 3.0% | 3.1% | 0.980 | 0.979 |
| 2 | 0.5 | 5.0% | 4.8% | 0.960 | 0.958 |

These projections and factors are supplied separately for teaching. The example assumes no single-curve identity, market calibration or schedule convention.

## Try before reading the solution

1. Calculate both fixed payments and FO floating payments. Why is notional not the value?
2. Find FO and independent net present value from the bank's perspective.
3. Change only forecasts, then only factors. Reconcile the two effects to the total difference.
4. Reverse the change order. Does the total change? Do individual components change?
5. Suppose payment 1's rate is already fixed at 3.0%. Which input is no longer eligible to change?

## Worked trace

Each fixed payment is 1,000,000 × 0.5 × 0.04 = EUR 20,000. The FO floating payments are 15,000 and 25,000. The net payments of −5,000 and +5,000 discount to −4,900 and +4,800, so the **FO value is −100**. In this simplified measurement, the negative value is a liability from this bank's side. It is not a EUR 1m liability just because the notional is EUR 1m.

The independent floating payments are 15,500 and 24,000. The net payments of −4,500 and +4,000 discount to −4,405.50 and +3,832, so the **independent value is −573.50**. Independent minus FO is **−473.50**.

| Step | Value EUR | Movement EUR |
|---|---:|---:|
| FO forecasts and factors | −100.00 | — |
| Independent forecasts, FO factors | −570.00 | −470.00 forecast effect |
| Independent forecasts and factors | −573.50 | −3.50 discount effect |

Now reverse the order. Changing the factors first gives −105, an effect of −5. Changing the forecasts next gives −573.50, an effect of −468.50. The total stays −473.50. The attribution order changes where the cross effect appears. Record the order you used, and do not present either component as the only right answer.

If payment 1 is already fixed at 3.0%, use that fixing in both scenarios. Its cash stays −5,000 whatever the new projected rate is. The independent total becomes −5,000 × 0.979 + 4,000 × 0.958 = **−1,063**, and the difference from FO is **−963**. Store a fixing and a forecast as separate fields, each with its date and source.

## Common wrong answers

- **Using EUR 1m as the value.** The notional sets the size of the interest, and this contract does not exchange it.
- **Copying −21.50 from the earlier bond case.** Those were different fixed cash flows. A floating leg changes the projected payments too.
- **Changing a past fixing with a new forward.** Once a coupon is fixed, the contract uses the fixing.
- **Calling −473.50 daily P&L.** These are two competing marks at the same time. They are not a P&L series over two dates.
- **Posting the difference automatically.** First align the contracts, conventions, source time, curve basis and approved evidence.

## Run and change an input

```text
python swap_repricing.py
python -m unittest -v test_swap_repricing.py
```

Expect FO −100, independent −573.50 and a total difference of −473.50 EUR. Five tests cover values, signs, fixings, attribution order and rejected inputs. Before you reverse the direction, predict +100 and +573.50. Add a test that identical input sets give a zero difference.

To finish, show the two payment rows, the reconciled bridge, the fixing variant and one evidence question. A real implementation also needs schedules, business-day and day-count rules, index resets, curve construction, a collateral basis, settled payments and the applicable adjustments. This example does not show them.

Primary background: [QuantLib rate-curve teaching slides](https://www.quantlib.org/slides/rate-curves.pdf). The numbers, simplifications and attribution order in this workbook are teaching assumptions written for this course.
