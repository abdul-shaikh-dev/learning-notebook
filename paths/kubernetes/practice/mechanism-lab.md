# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

Requirements are Python 3.14 or later, kubectl, and the existing disposable kind-notebook-lab from README.md with two Ready release-demo Pods.

From the extracted practice folder, run:

```
python readiness_drill.py
```

Expected result: PASS reports the same Pod UID, an unready endpoint and an unchanged restart count. RESTORED reports Ready again. This script creates no cluster.

Read `readiness_drill.py` to follow the checks. If one fails, inspect the Pod and
EndpointSlice state before changing the code. Then try the changed case in the lesson.

## Cleanup and scope

The script refuses to run if a gate already exists. It removes only its own /tmp/not-ready file in `finally`, and waits for recovery. If kubectl or API access fails during cleanup, use the context guard from the README. Remove the gate from the lab Pod that was printed or chosen, then inspect readiness. An interruption or a Pod replacement can stop recovery, so read the error instead of claiming PASS. The script deletes no cluster. Start with the supplied Service default, publishNotReadyAddresses=false. This extension has not been run against a cluster on this host.

## Primary references

The mechanism documentation was checked on 2026-10-02. Evidence from running it is kept separately.

- https://kubernetes.io/docs/concepts/workloads/pods/probes/
- https://kubernetes.io/docs/reference/kubernetes-api/discovery/endpoint-slice-v1/
