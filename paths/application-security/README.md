# Application security: made-up offline practice

Requirements: the Python 3.14 or later standard library, including SQLite. Keep security_lab.py, security_http.py and both test files together in the extracted folder.

```
python -B -m unittest -v test_security_lab.py test_security_http.py
```

The reference implements:

- object authorization further down the stack
- narrow field validation
- escaping HTML text
- SQLite parameter binding
- local opaque sessions
- a synchronizer-token comparison
- building structured audit records
- a fixed-window limiter in one process

`security_http.py` adds a PATCH route on loopback and a SQLite fixture backed by a file. Denied requests can then be checked against stored state, through a fresh connection. All records are made up. No credential is checked and no account is set up.

`Principal` means an identity that a trusted authentication adapter has already verified. Never build it from caller JSON. There is no implementation of JWT signing, verification or decoding, and nothing pretends that token cryptography passed. `Sessions.login` creates state for a fixture principal that is already authenticated. It does not check credentials. Time values are trusted monotonic numbers given by the fixture. The module is local training code that runs in sequence. It is not a hardened HTTP server, or a distributed implementation of sessions or a limiter.

Run `python -B -m unittest -v test_security_lab.py test_security_http.py`. Read each stage kit, then complete threat-model.md and verification-matrix.md. Source pointers use ASVS 5.0.0, and the IETF and OIDC guidance that applies. Selected controls and a passing test suite are not ASVS certification. Browser cookie attributes, real issuer and key validation, passwords and MFA, and production operations all need separate verification.

identity-provider-lab.md is an optional exercise. It needs a training tenant you are authorized to use and have chosen explicitly, and a maintained library. It also needs the exact setup documented, and cleaned-up evidence. The baseline runs without this extension. These files make no changes or requests to any real tenant or account.


## Reference scope and verification limits

The course covers selected web application controls from ASVS 5.0.0, released in 2025. Its original exercises use made-up data, and need Python 3.14 or later. They are not an ASVS certification, and not a complete HTTP server or identity provider.

## OWASP Top 10:2025 mapping

The lessons follow ASVS controls, not the Top 10. Each Top 10:2025 category still maps to lessons as shown below. Lesson numbers match the course list.

| Category | Lessons |
| --- | --- |
| A01 Broken Access Control | 4 authorization, 5 mass assignment, 9 CSRF, 13 SSRF |
| A02 Security Misconfiguration | 7 cookies and transport, 11 browser security headers |
| A03 Software Supply Chain Failures | 21 dependencies and advisories |
| A04 Cryptographic Failures | 7 HTTPS, 8 password hashing, 19 secrets |
| A05 Injection | 10 output encoding (XSS), 12 SQL parameter binding |
| A06 Insecure Design | 1 threat modelling, 22 abuse limits |
| A07 Authentication Failures | 3 authentication boundary, 6 sessions, 8 passwords and MFA, 15 to 18 OAuth, OIDC, PKCE and token validation |
| A08 Software or Data Integrity Failures | 14 unsafe deserialization and uploads, 18 token integrity |
| A09 Security Logging and Alerting Failures | 20 security events, 24 incident response |
| A10 Mishandling of Exceptional Conditions | Partly. Deny-by-default checks in 4 and negative tests in 23. Error handling as a whole is not covered. |

Source: https://owasp.org/Top10/2025/ (reviewed on 2026-11-08). The Top 10 is an awareness document, not a testing standard. Use ASVS for verification.
