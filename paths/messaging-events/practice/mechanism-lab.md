# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

Requirements are Python 3.14 or later, optional Pika, and the isolated loopback RabbitMQ recipe below.

From the extracted practice folder, run:

```
python broker_ack_drill.py
```

Expected result: PASS reports broker redelivery, one inbox row, balance=7 and a drained queue. It makes no claim about durability when the process crashes.

Read `broker_ack_drill.py` to follow the sequence of assertions. A failed assertion is evidence
to investigate. It is not a reason to weaken the expected outcome. Use the changed case
in the linked lesson to explain why the outcome follows.

## Cleanup and scope

The script creates one queue with a random notebook-ack-* name, and deletes only that queue on cleanup. If the process loses its connection, the queue expires after 60 seconds unused, as a fallback. The acknowledgement follows a committed local effect. The in-memory database survives only the connection loss, not the process exiting. No real broker was run on this authoring host.


## Optional disposable RabbitMQ setup (PowerShell)

You need a Docker installation that already works. This downloads a local broker
image and creates one named container. It does not provision a cloud service.
If notebook-broker-lab already exists, stop and inspect it. Do not replace it.
Run this from the practice folder. The teaching password is for local use only, and is not a secret.

```powershell
docker run --detach --rm --name notebook-broker-lab -p 127.0.0.1:5679:5672 -e RABBITMQ_DEFAULT_USER=notebook -e RABBITMQ_DEFAULT_PASS=notebook-local-only rabbitmq:4
docker exec notebook-broker-lab rabbitmq-diagnostics -q ping
python -m venv .broker-venv
.\.broker-venv\Scripts\python -m pip install "pika>=1.3,<2"
.\.broker-venv\Scripts\python broker_ack_drill.py
```

If the diagnostic reports not ready, run it again after startup. Continue only
when it succeeds. The image tag and the dependency range can move, so record the
real Docker image ID and the `python -m pip show pika` version for your run. Do
not expose this port on an interface other than loopback. Stop only the container
created above:

```powershell
docker stop notebook-broker-lab
```

The --rm container is removed when it stops. Keep or remove your own
.broker-venv after you inspect it. The script uses the fixed loopback port 5679
and the dedicated teaching credentials. It does not accept arbitrary broker URLs.

## Primary references

The mechanism documentation was checked on 2026-10-02. Evidence from running it is kept separately.

- https://www.rabbitmq.com/docs/confirms
- https://pika.github.io/pika/latest/modules/adapters/blocking/
