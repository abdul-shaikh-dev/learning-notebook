# Kubernetes local lab

Before you start, complete the container, build and runtime boundaries in Delivery & Operations (`delivery-operations`). The React (`react`), .NET (`dotnet`) and SQL Server (`sql-server`) paths cover their own application and data concerns. This separate Python and SQLite demo is not that full stack. Use Python 3.14 or later for the offline checks. They need no packages, cluster or cloud account.

```powershell
python -m unittest -v test_release_app.py check_manifests.py
```

Eight service tests and four offline checks on the manifest contract cover:

- local HTTP and storage
- chosen selector, port, security and namespace properties
- properties of the optional objects

The JSON files parse with standard Python, and Kubernetes accepts JSON manifests directly. These checks do not cover API schema admission, CNI enforcement, scheduling, storage or running probes. The service test uses the same code with changed version labels. It does not prove a rollback between different images.

With PowerShell, `./test_lab_guard.ps1` runs seven cases of guard behaviour separately, using a stub kubectl function. It rejects wrong contexts, remote endpoints and cleanup of namespaces without the marker. It also checks that admitted commands pass their arguments on. It never starts kubectl or connects to a cluster.

## Optional dedicated kind cluster (PowerShell)

Install current compatible versions of Docker Engine with Linux containers, kind and kubectl from their official instructions. Record the versions, and keep kubectl within the documented skew from the server. The APIs used are all stable:

- v1
- apps/v1
- batch/v1
- networking.k8s.io/v1
- rbac.authorization.k8s.io/v1
- autoscaling/v2
- policy/v1

Pod Security is pinned to restricted v1.34, so choose a compatible, currently supported Kubernetes node image. The author's environment had no running Docker daemon or cluster, and no cluster deployment ran during verification.

Review every manifest first. These opt-in commands create only a new named local cluster and namespace. Do not reuse a shared or production context.

```powershell
kind create cluster --name notebook-lab
kubectl config current-context
# Must be kind-notebook-lab; lab.ps1 also requires a loopback API URL.
docker build -t notebook-release:v1 .
kind load docker-image notebook-release:v1 --name notebook-lab
./lab.ps1 -Action Bootstrap
./lab.ps1 -Action Validate
./lab.ps1 -Action Apply
./lab.ps1 -Action Status
```

Bootstrap persists only namespace.json, which is marked training-owner=notebook. It must run before the server dry-run of the namespaced objects. A Namespace sent only as a dry-run would not persist, so it could not support the later objects. Validate asks the real local API to run admission checks without persisting the workload. Apply persists it and waits for the rollout. If the rollout fails, inspect the boundary that failed instead of disabling probes. All four app endpoints use the local image. imagePullPolicy Never needs the image loaded on the kind nodes.

After a successful rollout, run this in a separate terminal:

```powershell
kubectl --context=kind-notebook-lab -n notebook-lab port-forward service/release-demo 8080:8080 --address=127.0.0.1
```

Then call http://127.0.0.1:8080/version, /live and /ready. A read-only root filesystem and a /tmp emptyDir support the numeric non-root user. Each replica has its own scratch notes, so use version and health for the replicated exercises. This is not shared durable storage or a production web server.

## Focused optional manifests

Every optional command must keep `--context=kind-notebook-lab -n notebook-lab` and the review of the context and endpoint. No optional add-on is installed automatically.

- `job.json`: run `kubectl --context=kind-notebook-lab -n notebook-lab apply -f job.json`. Wait for the Job to complete, and read its logs before its 300-second TTL runs out. It checks Service DNS and HTTP, with no external effects.
- `rbac.json`: the viewer can observe Pods and logs, but not Secrets, and cannot change workloads. Use reviewed impersonation tests as the local admin for the allowed and denied rules. A faked impersonation result does not prove anything about application bearer tokens.
- `network-policy.json`: optional isolation of incoming traffic. Default kind networking does not enforce it. Set up a reviewed local CNI that supports policy separately. Then compare an allowed client Pod that has the label with a denied client Pod that does not. Applying the object alone does not test denial. Port-forward behaviour does not replace these tests between Pods.
- `storage.json`: a separate PVC and a writer Pod with made-up data. It needs a compatible default StorageClass and driver. Inspect how reclaim and ownership behave. Delete only storage-demo, recreate it and compare /data/message. Do not delete the PVC to test Pod replacement. Data on a local node is not disaster recovery.
- `hpa.json`: a CPU utilisation target of 60%, between 2 and 4 replicas. It needs resource metrics from Metrics Server or similar, and CPU requests. Unknown metrics do not prove scaling. No metrics add-on is bundled.
- `disruption-budget.json`: minAvailable 1 for eligible voluntary evictions. It gives no guarantee against node outages, or against every Deployment change.
- `demo-secret.json`: a fake token only, which the baseline does not need. Never replace it with real credentials in the public kit.

## Cleanup and evidence

For optional live positive and negative checks of NetworkPolicy, HPA and PVC, follow `optional-enforcement-track.md`. It names the CNI, metrics and storage prerequisites, the real commands, what you should observe and the cleanup. The offline manifest checks do not meet that rubric.

Stop port-forward with Ctrl+C. After you save the evidence and data you need, `./lab.ps1 -Action Cleanup` deletes only the marked notebook-lab namespace in the verified local context. Deleting the namespace also removes its claims, and can destroy their local data, so decide before you run it. The cluster itself stays. To remove the dedicated cluster later, review `kind delete cluster --name notebook-lab` explicitly first. It destroys the local cluster state.

Record:

- the API, client and node image versions
- the identities of applied and rendered objects
- rollout and probe events
- client results
- storage contents

Keep offline checks, API dry-runs and live evidence from the workload, CNI and storage apart. The Helm and GitOps lessons are exercises in rendering and reconciliation. This kit installs no chart, controller or CRD. Production needs real identity, data and backups, network enforcement, telemetry, several failure domains, capacity, secure updates and a recovery plan you have rehearsed.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `readiness_drill.py`. PASS reports the same Pod UID, an unready endpoint and an unchanged restart count. RESTORED reports Ready again. This script creates no cluster.

Requirements are Python 3.14 or later, kubectl, and the existing disposable kind-notebook-lab from README.md with two Ready release-demo Pods.


## Reference scope and verification limits

The references cover stable Kubernetes APIs and the official concepts reviewed for these lessons. Their review dates record when we checked that they apply. Running a cluster is an optional local exercise. The kit README records separately what actually ran.
