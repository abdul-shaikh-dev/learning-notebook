# Optional changed-case valuation exercise

Use the same made-up swap as swap-repricing.md. Keep the contract in view while you change inputs. These are arithmetic exercises. They are not market calibration, and they do not tell you to adjust a book.

## Start with a prediction

The bank receives floating and pays fixed. The notional is 1,000,000 with two half-year periods, so each fixed payment is 20,000. The FO floating forecasts are 3% and 5%, so the net payments are -5,000 and +5,000. Discount factors of .98 and .96 give -4,900 + 4,800 = -100.

Without running code, raise only the second forward by 10 basis points. That is .001 as a decimal rate. The cash change is 1,000,000 × .5 × .001 = 500, and the present-value change is 500 × .96 = 480. The new value is 380. With the contract and discount factors fixed, the value is exactly linear in that supplied forward. This is not a general sensitivity to a market curve quote.

Run `python -m unittest -v test_valuation_transfer.py` next to swap_repricing.py. Then write the calculations yourself before you compare them with value().

## Change what is known

Now the second rate has already fixed at 5%. Bumping its forecast must have no effect, because the known fixing sets the cash flow. If the program still changes the value, it has used the wrong input.

Reverse the receive and pay direction. Both the value and the effect of the forward bump change sign. Neither change alters the notional.

Last, raise only the first discount factor by .001. The first signed cash flow is negative, so the value falls by 5. A larger factor does not always raise the value of a signed portfolio. Work out the effect payment by payment before you explain the total.

## Apply it to a new break

A colleague reports a difference of 48,000 for the 10 bp bump to the second forward. Check the unit conversion first. .10 means ten percentage points, not ten basis points.

Another colleague reports 480 after the fixing is known. That calculation ignores the fixing. Code that runs can produce both numbers, but neither matches the stated input contract.

Try a negative first forecast, and then a discount factor greater than one. The reference accepts finite rates and positive factors, including these cases. Explain the signed cash changes. Do not add a rule that rates must be positive just because the original fixture had positive rates.

## What you can now do

You can calculate and investigate a supplied cash-flow bridge. You can test direction, units and whether a fixing takes priority over a forecast. You can tell a matched total apart from matched inputs. Schedule generation, day-count conventions, curve construction, options and desk-specific valuation policy need separate study. Use the daily P&L workbook next to connect position events to value.
