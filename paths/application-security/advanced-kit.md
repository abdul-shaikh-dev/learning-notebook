# Security verification and identity integration review

Deliver an evidence matrix and a runbook. Add an optional plan for integrating a real provider, with a clear opt-in and clear test boundaries.

## Run from the extracted folder

```
python -B -m unittest -v test_security_lab.py test_security_http.py
```

Expect ten test methods to pass. They include checks that denied loopback HTTP changes leave the stored data unchanged. They do not exercise a browser, an identity provider or a cryptographic validator.

## Optional practice

1. Run the whole local regression suite and OperationsTests.
2. Document the log fields, and the limits of a rate limiter in one process.
3. Map selected ASVS 5.0.0 controls to evidence that did or did not run.
4. Run the local loopback PATCH tests in test_security_http.py. Record the denied status, and the unchanged stored rows read through a fresh connection, followed by an authorized update.
5. As an optional provider plan, specify negative tests for the issuer, audience, expiry, signature and correlation, through maintained libraries. Run identity-provider-lab.md only if you opt into a training tenant you are authorized to use.
6. Write an incident and rotation plan with authorized containment and recovery.

## Reference approach

Run the local unittest suites. Use safe_audit and the limiter as narrowly scoped local examples. Complete verification-matrix.md with the exact commands and outcomes. The required offline evidence includes the PATCH denial and the unchanged SQLite rows. The IdP worksheet needs the learner to opt in to a training tenant, and a maintained OIDC and token library. Run its matrix only after you configure that environment. Record cleaned-up provider and library versions and the denial outcomes, not token text. Add an incident response and rotation plan aimed at the mechanism that was really compromised.

## Evidence rubric

- No raw token, cookie, credential or private body goes into the evidence.
- Claims from local tests match the boundary they really test.
- Provider and browser results are labelled as not run until they are observed.
- No fake JWT cryptography is implemented.
- The report rejects a blanket claim of ASVS certification, and covers practical recovery.
