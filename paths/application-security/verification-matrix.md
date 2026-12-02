# Security verification record

Candidate, runtime and library versions:
ASVS version that applies, and the chosen scope of requirements: 5.0.0, the selected course controls.

| Control or source section | Entry point | Made-up or authorized attack case | Expected denial or effect | Command run | Observed result | Remaining boundary |
|---|---|---|---|---|---|---|
| V8 authorization | read_document | Alice requests Bob's b, or c in another tenant | unavailable, with no private contents | fill | fill | real routes, ownership changing at the same time |
| V2 validation | parse_update | owner or role, wrong type, 81 characters, control characters | ValueError, and nothing changes | fill | fill | stored constraints, parsing the HTTP body |
| V1 SQL binding | find_title | a literal apostrophe and OR expression | no matches, and the two stored rows remain | fill | fill | the real driver, query and tenant scope |
| V7 sessions | identity and logout | an old, expired or revoked session | PermissionError | fill | fill | browser transport, shared storage |
| V3 CSRF | csrf | a missing token, another session's token, or a Unicode token | a safe denial | fill | fill | a real route, and browser origin behaviour |
| Local HTTP change boundary | PATCH /documents/a | no session or an expired one, missing CSRF, another owner or tenant, mass assignment | 403, 404 or 400, with unchanged rows read from a new SQLite connection, and success for the owner | `python -B -m unittest -v test_security_http.py` | fill | a real identity adapter, cookie attributes, browser behaviour |
| V9 and V10 tokens | a real validator | wrong issuer or audience, an expired or tampered token, or confusion about token purpose | rejected by a maintained validator | optional extension | not run until observed | provider keys, correlation, rotation |

Keep the expected and actual results apart. Add cases where the real user succeeds, so that an implementation that denies everything cannot pass. Record denied changes as unchanged state, not only as an error label. A local pass proves the local code's stated contract. Do not use it to claim full ASVS compliance or certification, or verification of a provider or browser.
