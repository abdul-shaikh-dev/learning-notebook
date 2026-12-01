# Inspect an HTTP boundary

With the course's .NET 10 SDK, run `dotnet run --project BoundaryChecks.csproj` from the extracted practice folder. It uses only framework libraries. No real URL is contacted, because a scripted HttpMessageHandler handles every request. The example.invalid address is made up.

The expected final output is `PASS: HTTP adapter success, missing, malformed, failure and cancellation contracts.` Any mismatch exits with a nonzero code. The assertions cover:

- the route and method
- a valid zero
- rejection before anything is sent
- missing fields
- the wrong ID
- negative minutes, or minutes given as text
- 404 responses
- 503 responses, with no retry
- cancellation after an explicit started signal

Read SessionClient first. Then compare the fake handler boundary with the existing loopback acceptance test for task-api. This check covers how the HttpClient adapter behaves. It leaves out server routing, transport, authentication and storage. JsonDocument raises JsonException when the JSON syntax is invalid. A wrong shape or value raises FormatException. This teaching protocol allows extra properties.

For an extension on your own, add a retry policy for reads that makes at most two attempts after a 503 response. A 503 followed by a 200 must succeed after two calls. Two 503 responses must fail after two calls. A 404 must stop after one call, and cancellation must prevent any further attempt. Do not reuse it for writes unless you have an explicit contract for side effects and reconciliation.

The project targets net10.0 by default. For a local compatibility experiment, copy these two files into a separate scratch folder and change the copied project's target to a framework you have installed. That is not a .NET 10 release check. You do not need to install a package or update the SDK just to read this lesson.
