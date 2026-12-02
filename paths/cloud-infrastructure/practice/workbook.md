# Cloud projects and evidence ledger

## Foundation: responsibility map

Describe how the current static notebook differs from an imagined authenticated React, .NET and SQL application. Identify what managed services are responsible for, the Azure scope, network paths, identity roles, data owners and cost categories. Compare a managed app deployment with a VM, and explain whether Kubernetes adds value for the chosen workload.

Reference: static hosting can stay enough for a personal read-only notebook. Authenticated writes add duties for the backend, data and identity. The subscription and tenant need explicit checks. Network, DNS and authorization are separate gates. Managed infrastructure does not own the application's access rules, or guarantee that a restore succeeds. Price categories need checking against current regional prices before you spend.

## Intermediate: operation and policy review

Run the 13 local tests. Work out examples of create, no-op, update, replace and destroy. Inject a simulated failure without changing the source inventory. Trigger the failures for missing tags, public storage and a role that is too broad. Inspect main.tf.json and its dependency references. Optional: copy only that template into a separate folder, then run init and validate, and record the real provider versions.

Reference: the model is not Terraform. Its name and kind changes show replacements as examples. They are not provider schema metadata. Local model checks do not enforce Azure policy. Real configuration validation needs initialized providers, and it still does not authenticate a working app or deploy resources. Sensitive flags hide the display. They do not keep state confidential. The supplied Azure template lacks private endpoint and app connectivity on purpose.

## Advanced: deployment, recovery and teardown portfolio

Create an ADR for a future full-stack notebook. Include:

- your assumptions about private and public paths
- narrowly scoped identities for deployment and runtime
- the design of a protected state backend
- credential boundaries for CI
- real tests for allowed and denied access
- recovery of resources and data
- an explicit cleanup inventory

Add looking up current prices as a future action, instead of inventing a cost. Draft a reviewed destroy sequence, for resources you own and can throw away.

Reference: validate untrusted pull requests without a cloud identity. Release actions that use credentials use reviewed artifacts and a protected scope. State and application data have separate backup and restore plans. Budget alerts do not stop spending. Restoring a resource definition does not restore rows or blobs. A replacement needs an explicit migration. prevent_destroy does not protect a block that was removed. Teardown can leave external or retained resources, so check what is left afterwards.

## Evidence ledger

| Check | What the supplied run covers | Evidence still needed |
|---|---|---|
| JSON and the teaching plan and policy | Local Python suite | None for this small model. Extend the tests for new rules |
| AzureRM schema | Optional init and validate | The real chosen provider version and the validate output |
| Identity and private networking | A design on paper only | Real allowed and denied requests, and checks of DNS and paths |
| Backup and restore | A design on paper only | A restore of made-up data in isolation, with measured objectives |
| Cost and teardown | Made-up arithmetic and a checklist | Current regional rates, the real inventory and what cleanup left |

Complete each stage by presenting your assumptions, the outputs you observed and the boundaries still open. This is a learning portfolio. It does not prove that you can run a production cloud system.
