# One research question, three implementations

Use this optional project after the AI Agents foundations. Work with the three
made-up import-policy records first. There is no response form to fill in.
Change the code, run the case, and explain a surprising result aloud if that
helps.

## 1. Make the graph work without a model

Use Python 3.14 or later in a fresh environment. These are the versions used for
the local check. They record a snapshot you can reproduce. They do not claim
that later releases behave the same:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install langgraph==1.2.12 langchain==1.4.3 langchain-openai==1.6.7 deepagents==0.7.21
.venv\Scripts\python -m unittest -v test_local_framework_lab.py
.venv\Scripts\python local_framework_lab.py
```

The graph retrieves evidence and drafts an answer. It checks that the citations
come from the evidence, then either finishes or drafts once more. The normal
fixture ends `citation_valid` after one attempt. `volcanoes` produces
`no_evidence` without drafting. Two unsupported citations end `rejected`. Follow
the tests before you study every framework API.

In a scratch copy, build the routing yourself from the behaviour tests. Keep
retrieval and the draft callable separate. Then add two defects, one at a time.
First, always route to drafting. Second, remove the attempt limit. Find which
test catches each one. The recursion limit is a last-resort bound. It is not the
application's normal result for missing evidence.

The evidence field maps stable IDs to text. The draft is one current string, and
attempts is an integer. A failed draft must not stay accepted only because an
earlier draft had a valid ID. The check allows a false claim with a real
citation, on purpose. One test shows that limit: checking where evidence came
from mechanically is not the same as checking that it supports the facts.

## 2. Swap in your local llama.cpp model

Start your existing server separately. Use the port it really listens on and its
model ID. The defaults below are examples, not settings detected on your
machine. Start with ordinary text generation before you test tool calls.

```powershell
.venv\Scripts\python local_framework_lab.py --mode chain --base-url http://127.0.0.1:8080/v1 --model YOUR_MODEL_ID
.venv\Scripts\python local_framework_lab.py --mode graph --base-url http://127.0.0.1:8080/v1 --model YOUR_MODEL_ID
```

Chain mode makes one model call with the retrieved context. Graph mode allows
one revision. Compare the same three questions: a failed import, a replay of an
identical batch, and a subject that is not there. Read the evidence and the
answer. A status of `citation_valid` alone does not show that the answer is
correct.

For your 8 GB VRAM setup, start with one request and this tiny corpus. Increase
the context only after you have watched memory use and response quality on your
real GGUF. Context, quantization and offload settings affect whether it fits.
The notebook does not promise that a model size will run on every
configuration.

The adapter accepts only literal loopback HTTP addresses. It uses a placeholder
API key, and turns off LangSmith tracing for this process. It does not load your
project documents. If your server needs authentication, adapt how credentials
are loaded privately, instead of committing a key. Diagnose timeouts or invalid
content before you increase retries.

## 3. Let Deep Agents choose the search

```powershell
.venv\Scripts\python local_framework_lab.py --mode deep --base-url http://127.0.0.1:8080/v1 --model YOUR_MODEL_ID
```

This version supplies `search_records` as a tool. It also gets the harness tools
built into Deep Agents. The default file tools, backed by state, do not give
access to your disk. No filesystem or execution backend is configured here.
Inspect the printed messages for real search calls and the evidence they
returned. A sentence that looks like a tool call is not a tool call. If the
model or server cannot produce compatible tool calls, keep using the explicit
graph, and treat that failure as useful evidence about what it can do.

Compare one concrete change: ask for two policies in one answer. Do planning or
delegation improve the support, or do they only add calls? Try an unknown policy
and check whether the agent invents an answer. Keep the graph's fixed tests,
even if the Deep Agents version seems more fluent.

## 4. Grow one corpus, not three unrelated demos

Only after the steps above work, replace the made-up dictionary with a loader
for a small documentation folder. Add a filename and a stable chunk ID, enforce
a limit in bytes, and keep the case with no evidence. Add one outdated document,
and require the answer to point out the conflict. Then change retrieval to
semantic search, and compare the same questions. Measure ranking quality
separately from the wording of the answers. The separate local research project
can supply the workflow for a larger corpus, but this downloadable kit stays
self-contained.

## 5. Where Fleet fits

LangSmith Fleet adds a managed workspace and a way to build agents. It is not a
fourth local runtime mode in this script. Without workspace access, use the
finished local app and this small migration exercise. Identify the search tool's
inputs and outputs, the three made-up records, and who may use the tool. Decide
whether a remote workspace can reach the tool at all. On a hosted service,
`127.0.0.1` means that service, not your PC.

When you get workspace access, configure one made-up read-only tool through the
connection method the workspace supports. Run the same three questions, and
inspect its trace and permissions. This guide does not expose a local port or
upload private documents. A local script that passes its tests does not show
that a Fleet connection works.

## Verification and source boundaries

The graph tests run real LangGraph with scripted drafts. The direct model mode
and the Deep Agents mode need your compatible server running. Model quality and
a Fleet deployment are separate checks. Importing the packages and building the
agent can succeed even when the model's tool calling fails.

Official references checked on 2 October 2026:

- [LangGraph state, nodes and edges](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [ChatOpenAI integration and custom base URL](https://docs.langchain.com/oss/python/integrations/chat/openai)
- [Deep Agents quickstart](https://docs.langchain.com/oss/python/deepagents/quickstart)
- [LangSmith Fleet](https://www.langchain.com/langsmith/fleet)
