# Stage projects

## Inspect the support export

Load the supplied file, and document that each row is one ticket. Check the types, and write a short summary of the data's quality.

- Check for 24 rows and 24 unique IDs.
- Count the known durations, without replacing missing values with zero.
- Show how one conflicting duplicate changes validation.

Reference approach: The supplied clean file has 24 unique tickets, and no missing required values. Keep its raw bytes unchanged. Reject the conflicting duplicate. Do not quietly choose a duration.

## Compare teams without multiplying rows

Attach the team owners, and calculate ticket counts, breach counts, rates and mean durations. Produce a labelled count chart.

- Enforce a many-to-one lookup, and reject teams with no match.
- Calculate the overall rate from ticket counts.
- Show a histogram separately from the comparison between categories.

Reference approach: Use validate="many_to_one", plus checks with the merge indicator. Each team has 12 tickets. Keep the denominator of all tickets at 24. Report the breach counts you really calculated. The chart labels ticket counts, not hours.

## Deliver a reproducible analysis

Create one command that validates the input, and writes a report, a chart and where the input came from. Explain the limits of the made-up sample.

- Test negative, infinite and conflicting values.
- Record the source hash and the library versions.
- Compare strict thresholds of 12, 24 and 48 hours without changing rows.
- Identify fields that are not known at prediction time.

Reference approach: Run the independent tests before you generate output. Include the count of 24 rows, the table, the source hash and the limits in report.json. Treat other thresholds as sensitivity checks. Leave outcome fields out of intake prediction.
