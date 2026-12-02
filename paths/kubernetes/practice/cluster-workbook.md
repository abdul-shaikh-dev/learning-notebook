# Cluster evidence workbook

Visual companions in the notebook:

- [Control-plane responsibilities](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/kubernetes/control-plane)
- [GitOps drift and reconciliation](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/kubernetes/gitops)
- [Recovery inputs](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/kubernetes/backup-production)

The original text traces below stay available for offline use.


## Foundation object trace
Draw the chain from the Deployment to the ReplicaSet and the Pod, and from the Service to its ready EndpointSlices. Record the desired and available counts. Map Pending, an unavailable local image and an HTTP readiness failure to their separate boundaries. Compare the selector, label and port values in workload.json. Record the dedicated context and the loopback server before any optional cluster operation.

## Intermediate controlled drills
1. Explain startup and /live compared with readiness and /ready. In the lab you opted in to, choose a real Pod and create /tmp/not-ready with a reviewed exec command. Observe ready 503 and live 200, and watch the Pod lose ready eligibility. Then remove that exact gate and observe the recovery.
2. Build and load a separately changed, compatible local image v2. Update the desired Pod template, and capture the old and new ReplicaSet identities and ready counts. Then restore a compatible earlier image. The supplied Python tests only simulate labels, so record whether distinct images really ran.
3. Apply the optional RBAC only after you review its scope. Use the local identity or impersonation to check that reading a Pod is allowed and reading a Secret is denied.
4. For NetworkPolicy, record the enforcing CNI and the real results from the allowed and denied client Pods. If no enforcing plugin is installed, mark this as reviewed only.

`optional-enforcement-track.md` gives a guarded sequence of commands for a local cluster, with positive controls for these live checks.

## Advanced selected operational evidence
- **Storage.** Inspect the class, access mode, reclaim policy and permissions. Keep a known made-up file through a Pod replacement. Plan backup and restore off the cluster separately.
- **Job.** Record the version check completing, the limit on failures and the logs. Explain why external effects still need idempotency.
- **HPA.** Record the resource metrics and CPU requests, the scale you really observed and the bounds of 2 to 4. Do not claim scaling from applying the object alone.
- **Disruption.** Keep voluntary eviction, rolling template updates and sudden node failure apart. Explain what minAvailable 1 protects.
- **Helm.** Generate your own chart folder. Lint and render it without installing, then compare the labels, ports and probes with the baseline contract.
- **GitOps.** Draw the chain from the desired-state source to the reconciler and the API, and a timeline of drift and revert. The paper exercise needs no controller installed.
- **Recovery.** List Git state, protected secret references, etcd state, PVC backing stores and external databases separately. Define a supported backup and restore, and business checks, for each one.

Reference conclusions:

- Service DNS can resolve when there are no healthy endpoints.
- Updating a ConfigMap value in the environment needs new process instances.
- RWO is a node access mode, not a lock that gives one Pod sole use for transactions.
- A PDB does not help two replicas on one failed node.
- Restoring etcd does not restore rows in an external SQL database.

The final packet includes what you observed when you ran things, the experiments you planned and the gaps for production. It does not claim that local kind is a production platform.
