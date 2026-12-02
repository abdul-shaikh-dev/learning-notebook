# Private-document authorization contract

Check tenant, owner and action decisions, and narrow update shapes, on made-up records.

## Run from the extracted folder

```
python -B -m unittest -v test_security_lab.AuthorizationTests
```

Expect two test methods to pass. They check the permission matrix, default denial, allowed fields and copied records.

## Optional practice

1. Run the AuthorizationTests suite.
2. Explain the boundary of a Principal that is already authenticated.
3. Build a matrix of owner, non-owner, tenant, role and action, including unknown and anonymous cases.
4. Reject owner and role fields in update bodies.
5. Complete the threat-model worksheet for read and update.

## Reference approach

Use Principal only as trusted fixture context. The policy needs a matching tenant, and either ownership or read-only reader permission. Unknown actions are denied. read_document returns a copy of an allowed record, and gives the same public unavailable error whether the record is denied or missing. parse_update accepts only title. Run AuthorizationTests, record the matrix, and extend a copy with a new action that you test explicitly.

## Evidence rubric

- Reads across owners and across tenants are denied without private data.
- Unknown actions are denied by default.
- Privilege fields cannot be mass-assigned.
- The report does not call made-up principals real authentication.
