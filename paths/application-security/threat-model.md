# Threat-model worksheet

Fill in one row for each workflow:

| Asset | Entry point | Trust boundary | Abuse case | Control | Verification | Observed result or limit |
|---|---|---|---|---|---|---|
| Bob's private document | document read | request, then trusted principal, then stored object | Alice guesses b | tenant, owner and action policy | a read of another person's document is denied without data | fill in after running |
| Document ownership | title update | body, then allowed fields, then the change | caller adds owner or role | an exact allowlist of fields, plus authorization | extra fields are denied before state changes | fill in after running |
| Account access | login or recovery | browser, then authentication adapter | repeated guesses or weak recovery | the provider's credential, MFA and recovery policy, plus abuse controls | negative cases with a real provider | not run in the local baseline |

Add actors, dependencies and other endpoints. State where the trusted identity is produced, which data can change at the same time, who may deploy the control, and what the control cannot establish. Keep credentials and private payloads out of this worksheet.
