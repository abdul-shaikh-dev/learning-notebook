# Validated content and session defence portfolio

Show text encoding, SQL parameter binding, the session lifecycle and a CSRF decision, with negative assertions.

## Run from the extracted folder

```
python -B -m unittest -v test_security_lab.ValidationTests test_security_lab.SessionTests
```

Expect five test methods to pass, covering content boundaries, HTML encoding, SQLite binding, the session lifecycle and CSRF denials.

## Optional practice

1. Run ValidationTests and SessionTests.
2. Test malformed shapes, exact title boundaries and control characters.
3. Compare encoded HTML text with a literal SQL search shaped like an injection.
4. Check rotation, exact expiry and logout.
5. Reject CSRF tokens that are missing or wrong, tokens from another session, and malformed Unicode tokens.
6. Run `python -B -m unittest -v test_security_http.py`, then list the browser and provider checks still needed.

## Reference approach

Use the bounded title parser, the encoder for HTML text nodes and SQLite placeholder binding. Do not reuse HTML escaping for other places output lands. Control time explicitly for session rotation, expiry and logout. Session tokens are random, and CSRF checks fail safely when the supplied text is malformed. Run the two suites, and record the expected and observed results. The loopback HTTP test checks the route policy and the stored rows. Cookie behaviour in a browser and authentication with a real provider are separate extensions.

## Evidence rubric

- Made-up attack strings stay data in the documented contexts.
- SQL binding runs against a real in-memory SQLite fixture.
- Expired or revoked sessions, and wrong CSRF tokens, fail.
- Local methods are not presented as browser or cryptographic integration.
