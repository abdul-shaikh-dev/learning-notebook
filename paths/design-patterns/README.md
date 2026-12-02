# Design patterns workshop

Visual companions in the notebook: [Export-preview collaboration](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/design-patterns/facade) and [Working-copy success and failure](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/design-patterns/unit-of-work). The text traces below stay available for offline use.


Read the 24-lesson path first, or use this workshop beside its three stage
projects. You need basic functions, collections, exceptions and classes first.
Python 3.14 or later is enough. You need no packages, accounts or services.

Save `workshop.py` and `test_workshop.py` into the same folder, then run:

```text
python workshop.py
python -m unittest -v test_workshop.py
```

The demo prints a JSON list, one successful output size, and `State: done`.
The 14 tests exercise contracts you can observe, and the failure paths. They do
not test a production database, concurrency, networks, security or performance.

## Vocabulary and collaboration

A **collaborator** is an object or function called to do part of a job.
A **contract** describes inputs, outputs, failures and side effects.
An **invariant** is a rule that must stay true at a defined boundary.
A **variation point** is a part expected to change on its own.
A **lifecycle** is the sequence of allowed states, and who owns the resources.

```text
Application entry point
   | chooses a formatter (simple factory)
   v
export_preview ----> validate_titles
   |
   v
measured wrapper --> selected formatter --> string result
   |
   +---------------> success-size recorder

complete_lesson --> unit_of_work --> working repository
                         |
                 body succeeds?
                  /          \
                yes          no
                 |            |
          publish copy   preserve original
```

Each arrow stands for a dependency or a call, not a deployed service. The whole
workshop runs synchronously in one process. There is no durable storage.

## Decision guide

| Pressure | Candidate | Simpler alternative | Cost or warning |
|---|---|---|---|
| A ranking or formatting policy you can swap | Strategy | Pass a function | Keep the return and error contracts compatible |
| Choose one implementation | Simple factory | An explicit branch at the entry point | Not every factory is Factory Method |
| A stable creator hands construction to subclasses | Factory Method | A constructor parameter | Inheritance couples the creator and its subclasses |
| Related products must vary together | Abstract Factory | Build the products explicitly | A family abstraction is not needed for one product |
| Valid construction in several steps | Builder | A constructor that validates | Mutable builders can leak settings between uses |
| An existing interface has different units or shape | Adapter | A small conversion function | Translating units and errors needs tests |
| Several subsystem calls make one use case | Facade | A focused function | It does not make the work atomic, and must not hide real failures |
| Add behaviour around the same role | Decorator | A direct call with explicit code around it | Order changes behaviour, so avoid blind retries |
| The same operation on leaves and groups | Composite | A direct tree traversal | Shared nodes, cycles and depth need a policy |
| Delay or control access | Proxy | An explicit loader or service call | Caching and remote failures stay visible concerns |
| Notify several local consumers | Observer | Explicit calls | Subscriber lifetime, order and failures need a policy |
| Store or delay an action | Command | A function plus its arguments | Undo and durable execution need extra guarantees |
| Behaviour follows allowed lifecycle transitions | State | A transition table | It does not solve concurrent updates |
| A stable algorithm with hooks for subclasses | Template Method | Inject functions | Hooks are fragile, and inheritance couples classes |
| Hide how traversal is represented | Iterator | Return a small list | Laziness delays errors and may hold resources |
| Replace infrastructure at a policy boundary | Dependency injection | Explicit function parameters | Ownership and lifetime still matter |
| A persistence collection for the domain | Repository | Use the ORM directly | Generic CRUD wrappers can add nothing |
| Coordinate the changes in one business operation | Unit of Work | Use the provider's transaction directly | Real atomicity comes from the provider |

## Stage projects

1. **Two-format study exporter.** Validate titles, choose lines or JSON, keep
   the order and reject unknown formats. Explain why functions are enough.
2. **Measured export preview.** Adapt seconds to whole minutes, add a wrapper
   that measures successes, and prove that a failure never counts as a
   success. Explain how facade, adapter, decorator and proxy differ.
3. **Local completion workflow.** Commit only the allowed move from active to
   done, and reject missing IDs and repeated completion. Prove the rollback
   after a working change, then write a plan for a production migration and
   its integration tests.

The full rubrics and worked design solutions are in the online path and the
printable study pack. Attempt each brief before you read the reference code.

## Contracts and limits

- Titles are trimmed and must not be blank. Previews keep the order and do not
  change the input lists. JSON and line output show the same validated titles.
- Measurements count the characters of successful output, not bytes or elapsed
  time. Nothing is retried, and exceptions pass up to the caller.
- The minutes adapter rounds down seconds given as integers that are not
  negative. It rejects booleans, strings, negative numbers and fractions. This
  is an explicit rule for showing study time. It is not a general rounding rule
  for money.
- Lesson values are immutable strings in a frozen dataclass. The shallow copy
  that the local unit of work uses is enough for these values only. Adding
  nested mutable fields means rethinking who owns what.
- The store runs in one process, in sequence. Replacing a dictionary with clear
  and update is not atomic for concurrent observers, not durable and not safe
  from crashes. No database guarantees are implied.
- Repeated completion is rejected. Another application might choose to answer
  with success each time instead. That is a contract decision, and it needs
  tests.
- The failing-repository test proves that this local working-copy failure is
  not published. It cannot prove SQL constraints, isolation or how the provider
  translates queries. Use integration tests against the real provider for
  those.
- Do not send email inside this local unit of work and call it atomic. External
  effects need their own design for delivery, retries and duplicates.

## Discuss your design

Explain which change is hard, and how your design helps. Compare it with a
simpler option, then name a test that would catch a broken assumption. Discuss
failure handling or resource ownership when your design changes them. You can
explain this aloud or keep a short note. No worksheet is required. Name one
future requirement that would make you rethink the design.

## Catalogue and collaboration lab

This catalogue, written for Python, covers all 23 GoF patterns, and adds dependency injection, Repository and Unit of Work. The standard source is Gamma, Helm, Johnson and Vlissides, Design Patterns (1994), ISBN 9780201633610. Read the Chain of Responsibility and Mediator lessons, and collaboration.py. Run `python -m unittest -v test_collaboration.py`.

A chain stops at the first handler that accepts, while Observer broadcasts to everyone. Mediator owns the rules of coordination. Command represents an action. As an exercise, reverse the overlapping handlers, add a new prerequisite, and check that failed validation produces no notification. The local notification records give no guarantee of external delivery.

## Refactoring lab

Use `legacy_export.py`, `test_refactoring.py` and `refactoring-lab.md` to practise the real structural migration. `refactored_export.py` shows one end point that keeps the behaviour the same. Run `python -m unittest -v test_refactoring.py`.
