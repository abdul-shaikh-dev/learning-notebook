# Journey checkpoints and evidence

## Foundation: one feature across the stack
Create and list sessions. Validate 0, 1440, -1, 1441, a blank title and boolean minutes.
Keep a draft when the API is stopped, and show a useful error instead of an
empty list. Add the Open minutes summary from the first slice, without
duplicating task state. Check for 25 before completion, 0 after success, and 25
unchanged after a rejected update. A text filter is another optional extension.
Check both the HTTP status and what the user sees.

## Intermediate: reliable persistence and conflict handling
Use the SQL database kept for this work, and prove that data survives a
restart. Run the check with two writers. Open the UI in two tabs, and complete
the same version in both. The second must show a conflict until Reload. Add
editable titles, with a kept draft and an explicit compare.

Design the idempotency tests here. Implement keys for many users after the
identity milestone below. A fixed made-up owner is enough only for the local
receipt fixture. Add an idempotency key for POST. Repeating the same key and
payload returns the original result. Reusing the key with a different payload
returns a conflict. Store the key and the created task atomically, and test
retries after a committed response is lost.
The baseline does not implement idempotent create.

## Advanced: identity, release and recovery
Follow Application Security to integrate a real OIDC provider. Take the owner
from verified claims, enforce the owner on list and update, and test another
user's ID with two accounts. A query string or client header is not a trusted
identity. Add CSRF defence if you use cookies. Do not expose the anonymous
reference on a public host while you make these changes.

Build the frontend and API once in CI, record the artifact's identity, and
promote the same bytes. Run the acceptance tests against an isolated test
database. Keep liveness separate from readiness that depends on SQL. Pass trace
context along, record bounded request metadata, and measure a defined workload.
Practise backing up and restoring into a NEW database, and check task counts and versions after recovery.
Document how long recovery took, how much data loss is
tolerated, whether a deployment rollback is compatible, and which checks did not
run. Creating infrastructure is optional, and needs a separate sandbox you own.

## Optional notes
Keep the command output or a short note when it helps reproduce a result. No
worksheet is required. Passing the baseline checks proves only the supplied
local behaviour. Use the separate cases above to check your own extensions. Name
the boundaries you have not tested when you discuss a release or a recovery
claim.
