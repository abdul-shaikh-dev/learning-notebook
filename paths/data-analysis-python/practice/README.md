# Data analysis practice

These are made-up completed support tickets, one row per ticket. Start with projects.md before you read analysis.py. The scripts are complete references. Build your own solution in a separate file, and test it with small cases before you compare it.

## Run

Use Python 3.14 or newer for the dataset checks. The pinned analysis libraries need Python 3.14 or newer, and the full suite was checked with Python 3.14. You need no account, GPU or network service to run the analysis. Installing the dependencies needs package access once. Reading the lessons and running the dataset checks need no third-party packages.

From this extracted folder:

```text
python -m unittest -v test_dataset.py
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m unittest -v test_analysis.py
.venv\Scripts\python analysis.py --out report-output
```

On macOS or Linux, replace `.venv\Scripts\python` with `.venv/bin/python`. The tested direct libraries are pandas 3.0.6, NumPy 2.5.3 and Matplotlib 3.11.2, and the requirements pin these versions. Dependencies of those libraries are not fully locked. The report records the versions really used. After you check an environment, use `python -m pip freeze` to record its full set of packages, if you need to reproduce that environment.

The dataset suite has two tests. The dependency suite has six tests. They cover invalid inputs, a summary calculated separately, failing joins and JSON output that repeats exactly. Passing the references does not test your own implementation. Adapt the tests to import your module, or first compare against fixtures you calculated by hand.

The command writes report.json and counts.png under the output folder you choose. It reads the input next to the script, so changing the working folder does not pick a different dataset. The report has 24 rows, 12 tickets per team and an overall breach rate of 10/24. The chart needs no display, because the script uses the Agg backend. Remove the generated output folder when you no longer need it. Do not remove source files.

## Data dictionary

- ticket_id is a unique label, T001 through T024.
- created_date is an ISO calendar date with no time zone, from January 1 through January 24, 2026.
- channel is email or chat, recorded at intake.
- priority is low or high, recorded at intake.
- team is billing or technical, assigned at intake for this exercise.
- customer_messages is a whole count, not negative, of the messages supplied at intake. It does not count later messages.
- resolution_hours is the completed duration, which is not known at intake.
- breached is 1 exactly when resolution_hours is greater than 24, and 0 otherwise. Exactly 24 does not breach.

teams.csv has one owner for each team. The owner is made up, and is not a model feature. Required values may not be missing in this kit. Extra columns are allowed, and the report ignores them. Real data may need a different contract, and an explicit policy for quarantining bad rows.

## Explore and extend

Create a separate copy with a missing duration. Explain the denominator you would use for a mean of the known durations. Do not quietly fill it with zero. Add a histogram of durations, then compare what it shows with the mean and median. Try breach thresholds of 12, 24 and 48 hours, while keeping the population fixed.

This small, invented dataset cannot estimate real service performance, or support claims about causes. The machine learning path uses a larger, separate made-up file with related columns. Do not combine the files as if they were measurements from one service. The prediction task must leave resolution_hours and breached out of its inputs.
