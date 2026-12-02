# Optional live enforcement track

Run this only in the dedicated `kind-notebook-lab` local context. `lab.ps1` guards that context, but it does not create the cluster. You need:

- kubectl, kind and a local container runtime
- a CNI that **enforces NetworkPolicy**
- Metrics Server, or another working resource metrics API
- a default StorageClass
- access to the made-up client image

Kind's default networking alone does not show that NetworkPolicy is enforced. Never apply this to whatever context happens to be current.

For a fresh disposable cluster, follow the [Cilium kind installation guide](https://docs.cilium.io/en/stable/installation/kind/) to create a kind config with `disableDefaultCNI: true`. Then create the cluster with `kind create cluster --name notebook-lab --config <reviewed-config.yaml>`. Install the documented compatible Cilium release, and check its status **before** you run `lab.ps1 -Action Bootstrap/Validate/Apply` from README.md. This differs from the basic kind command in README.md, which uses kindnet and cannot prove policy enforcement. Follow the [Metrics Server installation and compatibility instructions](https://kubernetes-sigs.github.io/metrics-server/) for this cluster, and check `kubectl top pods` before you apply the HPA. If local kubelet certificates block metrics, use only a documented configuration for a dedicated local cluster, or mark the HPA check as not run. Confirm the default StorageClass and that the PVC binds before you claim anything about storage behaviour.

Set up a guarded kubectl call in PowerShell. Then run the base lab, and apply the existing policy, HPA and storage manifests only once their prerequisites are in place.

```powershell
$ctx = 'kind-notebook-lab'
kubectl config current-context
kubectl --context $ctx -n notebook-lab get deploy release-demo
kubectl --context $ctx -n notebook-lab get --raw /apis/metrics.k8s.io/v1beta1/pods
kubectl --context $ctx get storageclass
kubectl --context $ctx apply -f network-policy.json
kubectl --context $ctx -n notebook-lab describe networkpolicy app-ingress
```

For evidence about the policy, run two disposable clients in the same namespace. The allowed client has the label that `network-policy.json` names, and the denied client does not. Wait for both to become Ready, then run the same command in each.

```powershell
kubectl --context $ctx apply -f policy-clients.json
kubectl --context $ctx -n notebook-lab wait --for=condition=Ready pod/allowed-client pod/denied-client --timeout=120s
kubectl --context $ctx -n notebook-lab exec allowed-client -- curl --max-time 3 -fsS http://release-demo:8080/ready
kubectl --context $ctx -n notebook-lab exec denied-client -- curl --max-time 3 -fsS http://release-demo:8080/ready
```

Expect the allowed request to return `{"ready":true}`, and the denied request to fail or time out. If both succeed, stop and investigate the CNI, the selector and policy enforcement before you draw a conclusion. A failed denied request on its own could also be a DNS or readiness failure. The allowed request succeeding at the same time is the positive control. Record the Pod labels and EndpointSlices.

For the HPA, first confirm that `kubectl --context $ctx -n notebook-lab top pods` returns CPU readings, and that the Deployment has CPU requests. Apply `hpa.json`, and watch `kubectl --context $ctx -n notebook-lab get hpa release-demo -w`. In a separate terminal, choose one release-demo Pod and run `kubectl --context $ctx -n notebook-lab exec <pod-name> -- python -c "import time; end=time.monotonic()+180; exec('while time.monotonic()<end: pass')"`. The process stops itself after 180 seconds, even if the client disconnects. Watch the real CPU metrics and the desired and current replicas. Scaling can take minutes, and depends on resource metrics and cluster capacity. Claim that scaling happened only if you observe the metrics and the replica changes. The target range is 2 to 4. Record the values you observe and the delay before scaling down. This made-up CPU work does not model useful user traffic.

For PVC behaviour, run `kubectl --context $ctx apply -f storage.json`. Wait for `pvc/lab-data` to bind and `pod/storage-demo` to become Ready. Write a **unique** token with `kubectl --context $ctx -n notebook-lab exec storage-demo -- python -c "from pathlib import Path; import uuid; p=Path('/data/unique'); p.write_text(uuid.uuid4().hex); print(p.read_text())"`, and record its output. Delete **only** `pod/storage-demo`, apply `storage.json` again, and read the token with `kubectl --context $ctx -n notebook-lab exec storage-demo -- cat /data/unique`. The exact token must match. The manifest's default `/data/message` can be recreated on a fresh volume, so it is not enough evidence. Compare the PV, StorageClass and reclaim details. A local disk is not a backup. An unbound claim or a Pending Pod means a prerequisite is missing. It does not prove persistence. Do not change the class on a shared cluster.

After you save the evidence, clean up only these optional clients, the policy, the HPA and the storage objects.

```powershell
kubectl --context $ctx -n notebook-lab delete pod allowed-client denied-client --ignore-not-found
kubectl --context $ctx -n notebook-lab delete networkpolicy app-ingress --ignore-not-found
kubectl --context $ctx -n notebook-lab delete hpa release-demo --ignore-not-found
kubectl --context $ctx -n notebook-lab delete pod storage-demo --ignore-not-found
kubectl --context $ctx -n notebook-lab delete pvc lab-data --ignore-not-found
```

Deleting the PVC can remove data, depending on the StorageClass reclaim policy, so save the evidence you need first. Record the commands you ran, the positive and negative outputs, the CNI, metrics and storage prerequisites, and the cases you did not run, each separately. Sources: [NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/), [HPA](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), [persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/).
