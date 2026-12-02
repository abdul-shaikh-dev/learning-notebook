# Networking and the web stage projects

Each project is optional. Work through its stage lessons first. Try one changed case before you open the reference.

## Layered request and DNS worksheet

Implement URL-origin comparisons and offline DNS expiry, then explain where an HTTP response fits in the request journey.

Practice:

- Parse the scheme, host and default port, and reject credentials, fragments and unsupported schemes.
- Store an offline address with TTL and test just before and at expiry using injected time.
- Distinguish a resolved name, an available listener, an HTTP response and readable body bytes. Certificate identity checks follow in the intermediate stage.

Check your result:

- Examples include different scheme and port origins.
- TTL tests do not sleep or access a public resolver.
- The model is labeled incomplete and separate from real DNS.

Reference: Compare origin tuples, and DnsCache lookups just before expiry and exactly at it. Run the two named ProtocolModels tests. The address is for documentation only, and no DNS request is sent. Leave retry_allowed for methods-retries in the next stage.

## Loopback HTTP diagnostic client

Run a complete local server and client exercise on a temporary port, and classify the transport, HTTP and body outcomes.

Practice:

- Use the supplied local_server context manager for its loopback port and cleanup. Focus on what the client observes before you change the server's internals.
- Check GET, HEAD, ETag with 304, and a missing route. Leave redirect policy for the advanced stage.
- Observe the made-up cookie being issued and the private route being denied, without claiming real authentication.
- Compare malformed JSON in a 200 with a 503 status. Leave the full schema decoder for body-contracts in the advanced stage.
- Permit retries only for the explicit safe-read policy with attempts and time left.

Check your result:

- Status, headers and content are asserted separately.
- HEAD and 304 have no body.
- The fixture owns its port, threads and cleanup.
- Evidence is HTTP/1.1 loopback, with no TLS or browser enforcement claim.

Reference: Use the supplied local_server and fetch helpers to compare GET, HEAD, a conditional GET and the cookie denial. Run the four selected tests, including the assertions on the read-retry policy and the TLS configuration. The fixed cookie does not authenticate accounts. Redirects and stalled responses come back in the advanced project.

## Bounded observation and cache review

Validate observations, cache public responses in the model and track retries against a deadline. Explain what the resulting tests establish.

Practice:

- Limit the body size, and require the media type and the exact schema with lesson and version.
- Reject private cache insertion and test exact freshness expiry with an injected clock.
- Stop new GET attempts after the attempt budget or overall deadline.
- Record only the status and attempt metadata, and classify the final failure.
- Explain which drills are still needed for real TLS, browser CORS, real DNS and proxies.
- Use the supplied /stall fixture to observe a client timeout, and inspect a 307 before deciding whether to follow it.

Check your result:

- Malformed syntax, incompatible types and wrong media type each reject.
- User-specific output is not placed in the shared model cache.
- Three transient failures cause exactly three calls.
- An exhausted deadline causes no new dispatch.
- Callback timeouts, backoff and complete HTTP caching remain named extensions.

Reference: network_resilience.py implements the observation decoder, a SharedCache that leaves out private responses, and bounded_get with an injected clock. ResilienceTests checks contract errors, cache expiry and retry counts. ProtocolModels only checks the default TLS settings. The retry callback must have its own limit. This model has no jitter and no production HTTP cache parser.
