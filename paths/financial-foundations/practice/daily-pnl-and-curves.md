# Two practical finance investigations

All data is made up. Work the arithmetic in a spreadsheet or on paper before you run the reference. The CSVs and Python files are together at the root of the finance practice ZIP. Python 3.14+ is optional. You need no packages, market feeds or account access.

Run `python finance_workbook.py` for the calculations and `python -m unittest -v test_finance_workbook.py` for five checks. The code uses decimal arithmetic. It is a small fixture. It is not a parser for any file, and it is not a production reporting engine.

## 1. Reconcile two dates, not just two marks

Open `two-date-events.csv`. All prices and deductions are in EUR. EURUSD means USD for one EUR.

- Opening: 100 shares, cost EUR 90 each, market price EUR 100, deduction EUR 20, FX 1.10.
- During the period: buy 20 at 102, sell 30 at 105, and receive a dividend of EUR 50 on the opening holding.
- Closing: 90 shares at 104, deduction 35, FX 1.12.

All events are settled. All cash flows translate at the supplied event rate. There is no tax, no fees, no financing, no unsettled balance and no other event. Cash balances are outside the valued position. The cash-flow return includes their signed movement once.

Before you look below:

1. Reconcile the opening quantity plus trades to the closing quantity.
2. Calculate the raw and adjusted opening and closing values, the cash movement and the EUR period return.
3. Convert the opening and closing values and each cash flow at their stated rates. Work out the USD period return.
4. Explain the difference with three parts: the local return translated at closing FX, FX on the opening carrying amount, and any cash-rate difference. Do not force an unexplained residual to zero.
5. Work out the realised and unrealised amounts under FIFO. Compare them with a weighted-average cost after the buy. What changes, and what stays the same?

### Worked answer

Quantity: 100 + 20 − 30 = 90. Cash: −2,040 + 3,150 + 50 = 1,160 EUR. Raw values go from 10,000 to 9,360. Adjusted carrying values go from 9,980 to 9,325. Raw period return: 9,360 − 10,000 + 1,160 = 520 EUR. The deduction rises by 15, which reduces the period result to 505 EUR.

A separate driver bridge gives the same 505 EUR:

- 400 from 100 opening shares × a price move of 4
- 40 from 20 new shares × a gain of 2
- 30 from 30 sold shares × 1 above the closing mark
- 50 dividend
- −15 adjustment

This order is one chosen way to explain the result. It is not a standard that every desk uses.

The USD closing carrying amount is 9,325 × 1.12 = 10,444. The opening amount is 9,980 × 1.10 = 10,978. Cash is 1,160 × 1.12 = 1,299.20. The period return is 10,444 − 10,978 + 1,299.20 = 765.20 USD.

The bridge has three parts. The local return is 505 × 1.12 = 565.60. The opening FX effect is 9,980 × (1.12 − 1.10) = 199.60. The cash-rate difference is 0. The sum is 765.20, and the residual is 0. If the dividend is translated at 1.11 instead, the cash-rate difference is −0.50 and the total is 764.70. The script tests this variation.

Under FIFO, realised profit is 30 × (105 − 90) = 450. The remaining cost is 70 × 90 + 20 × 102 = 8,340. Closing unrealised profit is 9,360 − 8,340 = 1,020. Opening unrealised profit was 1,000. The period raw return is 450 + (1,020 − 1,000) + 50 = 520.

The weighted-average cost after the purchase is 92. Realised profit is then 390 and closing unrealised profit is 1,080, so 390 + (1,080 − 1,000) + 50 = 520. The allocation changes, and the total does not. These are simple cost allocations. They do not recommend an accounting or tax policy. How the period appears in the financial statements depends on classification and the applicable rules.

### A position event that is not a trade

A two-for-one split after closing turns 90 shares at 104 into 180 shares at 52. The total value stays 9,360. The cost per share halves, and the total cost stays the same. In this example the split alone produces no return.

A cancellation must reverse the original event by its identity. If you add a corrected booking without cancelling the first one, the holding is counted twice.

Trade-date and settled quantities can differ. If the 20-share purchase had not settled, a trade-date view could show 90 shares while the settled quantity is 70. The difference is an unsettled obligation. That is a different reporting basis. Do not put 70 into the settled-case cash equation and call the difference a loss.

## 2. Work out an independent value from inputs

Open `curve-inputs.csv`. It has a one-year cash flow of 50 EUR and a two-year cash flow of 1,050 EUR. The cash flows and timing are the same in both valuations. The FO discount factors are 0.95 and 0.90. The independent factors are 0.94 and 0.88. These factors are supplied. They are not calibrated from live instruments.

Calculate each cash flow's present value under each curve. Explain the signed difference, independent minus FO, by tenor. Before you approve a correction, list the evidence you still need:

- a comparable valuation date
- the currency
- the collateral and discounting basis
- the contractual cash-flow conventions
- whether the independent source is suitable

Arithmetic alone does not choose the correct curve.

### Worked answer

FO = 50 × 0.95 + 1,050 × 0.90 = 992.50. Independent = 50 × 0.94 + 1,050 × 0.88 = 971.00. The difference is −21.50 EUR, with −0.50 from year one and −21 from year two. Reversing all cash-flow signs reverses the value difference. This is a fixed-payment teaching instrument. It is not a full swap model with floating forecasts.

Now take a separate flat annual-rate scenario, and discount the same cash flows at 5% and 6%. The values are 1,000 and 981.666073, so the exact change is −18.333927. The derivative at 5% is −50/1.05² − 2 × 1,050/1.05³. Multiply it by 0.01 for the 100 bp rate move to get −18.594104. The approximation residual is +0.260178.

The discount-factor bridge was exactly linear in the supplied factors. The step from a rate to a discount factor is not linear. Never apply a sensitivity whose unit or sign is not stated.

## What to submit

Submit a workbook with the input rows, independent calculations, signed bridge, residual and a written conclusion on the evidence. Change one event FX rate and one curve factor, and predict the effect before you recalculate. Explain two ways an output can reconcile mathematically and still use invalid evidence.

## References and scope

- [IFRS-aligned AASB 13, December 2022](https://standards.aasb.gov.au/aasb-13-dec-2022), paragraphs 24–26 and 61–67, and Appendix B on present-value techniques. This is dated measurement context. Australian-specific provisions are left out of general IFRS claims.
- [Basel CAP50](https://www.bis.org/committees/bcbs/basel-framework/standard/cap/50/inforce/2019-12-15/published/2019-12-15), 50.6–50.8, on model controls and independent input verification. These are referenced framework provisions. They do not certify every current local implementation.
- The arithmetic, attribution convention and cost-allocation comparisons above are made-up teaching examples. They were reviewed on 27 September 2026. The executable checks verify their identities, not legal classification or market calibration.
