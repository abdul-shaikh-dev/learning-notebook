# Practice population answer key

All positions, thresholds and approvals are made up. Every amount is in USD. Compare clean prices on an aligned basis. Signed difference = independent value − FO value. The learning threshold is breached only when the absolute difference is strictly greater than the threshold. This rule sets the order of investigation. It does not authorise a booking.

| Trade | FO clean/supplied value | Independent clean/supplied value | Signed difference | Amount trigger | Evidence conclusion |
|---|---:|---:|---:|---|---|
| BOND-001 | 19,960,000 | 19,930,000 | −30,000 | Yes | Current source. Investigate and use the scenario's approved correction |
| BOND-002 | 4,900,000 | 4,875,000 | −25,000 | No, exactly at threshold | Unverified, because the source is stale, whatever the amount |
| BOND-003 | −10,100,000 | −10,080,000 | +20,000 | Yes | Current source. Positive signed difference for a short |
| BOND-004 | 2,850,000 | Missing | Missing | Cannot determine | Missing evidence. Keep the position and route the gap |
| SWAP-001 | 450,000 | 426,000 | −24,000 | Yes | Supplied input-repriced values. Inspect the aligned curves and configuration |
| OPTION-001 | 2,000,000 | 1,970,000 | −30,000 | Yes | Supplied model estimate. Not proof of observable evidence, and not a booking |

## Case bridge for BOND-001

1. FO clean value = 20m × 99.80 / 100 = 19.96m.
2. Independent clean value = 20m × 99.65 / 100 = 19.93m.
3. Supplied approved correction = −30k.
4. Separate approved bid-offer deduction = 10k. Accounting clean FV = 19.92m.
5. Fixed accrued interest = 40k. Accounting dirty FV = 19.96m.
6. The scenario evidence supports Level 2. There is no qualifying Level 1 quote, and all significant inputs are observable.
7. The supplied gross close-out requirement of 16k, less the eligible 10k booked for the same source, gives 6k before aggregation.
8. The supplied residual MPU requirement of 8k, with no eligible offset for the same source, gives 8k before aggregation.
9. The diagnostic sum before aggregation is 14k. This exercise does NOT calculate the final regulatory AVA.

The price correction aligns the central mark. It is not assumed to cover the separately supplied residual MPU uncertainty. An accounting adjustment can offset an AVA assessment only when it covers the same uncertainty at the right level.

## Investigations to practise

- Leave BOND-004 in the population with its missing fields. Compare how a left join and an inner join against prices affect coverage.
- Duplicate a source row, and check whether a naive join doubles the face amount and value.
- Change one quote from clean to dirty, and see the false discrepancy when conventions are not aligned.
- Keep source quality and amount-trigger status in separate columns.
- Do not net favourable and adverse differences before you investigate them. Totals can hide exceptions that offset each other.
- Compare the option's Level 3 classification with its numerical difference. A smaller difference would not change the level by itself.

## Data dictionary

- `SignedFaceOrNotional` is the bond's signed face amount. A derivative's notional is context, not market value.
- `FOCleanPrice` and `IndependentCleanPrice` are per-100 bond clean mid quotes. Empty means missing or not applicable. It never means zero.
- `FOValue` and `IndependentValue` are supplied derivative values for comparison.
- `SignedAccruedInterest` is a position-level currency amount. It does not change in these exercises.
- `SourceQuality` is a separate evidence assessment. A fresh model estimate is not automatically observable market evidence.
- `LearningTolerance` is a made-up amount threshold. It is not a regulatory rule.
- `IllustrativeFVLevel` is a supplied classification, except for BOND-004, where the evidence is not enough on purpose.
- `SignificantUnobservableInput` is a supplied teaching judgement. It is not a calculated production significance test.
