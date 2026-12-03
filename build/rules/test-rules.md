# Test rules (T1 to T7)

Read it in full before a test, a test run or a dev server. Rules keep their code everywhere. "Section N" is section N of the product's Build pivot,
`<pivots.dir>/product_build_context.md`, which holds the product's facts; a rule the product lifts is
written there, in the section concerned, with its code and the reason. "Collaboration rule N" is a rule
of `pos-core`.

| Reader | Rules |
|---|---|
| `qa-engineer` | all of them |
| `pos-mockup`, every agent that writes code | T1 |
| the session before a push | T1, T7 |

## Rules: tests (T)

**T1. One dev server.** End-to-end tests reuse the server already running; never start a second one
(memory exhaustion and a corrupted build cache on a single machine). If none runs, the test runner
may start one itself when its configuration reuses an existing server. A session asks the owner
before starting a server (collaboration rule 8).
- The dev server port is a queue between sessions: take it free or handed over, say what runs before
  going ahead, check which working copy it runs from, free it and tell the session that waits. A
  session that wants the port while another holds it asks to be notified when it is free.
- **Never kill a process you did not start.** Stop only your own server, by its process id; never a
  kill by image name (every Node process of the machine), never a second port.
- **An agent never starts a server and never kills a process.** Its verification goes through unit
  tests; when a render in the app is needed, it says so to the lead, who does it on its own turn.
  Not enough memory: it says so and frees nothing. Why: a brief that named a second port made an
  agent start a second server, which then killed every Node process on the machine.

**T2. Authentication in tests.** A setup step signs in with a test account's password and saves the
session state that the authenticated tests reuse. Credentials live in the local environment file,
never in the repository. The setup lands on a neutral page, never inside a tenant's space (the first
one listed may be a customer's). A test never clicks "log out": it destroys the session for every
test after it. A session token expires: a run longer than its lifetime fails mid-way. Before
concluding that tests are blocked from a stale file, read `origin/<main>`.

**T3. Selectors that survive the build.** Role, text, test id, href and HTML id. Never a CSS-module
class name: it is hashed at build time and will not match.

**T4. Independent, patient, clean tests.** Each test runs alone. No arbitrary sleep: wait for a
visible element, a URL or a response. A test that creates data removes it, or uses isolated
fixtures. A writing test uses the test copies of section 10, never a reference or an imported item
(collaboration rule 33).

**T5. What a feature's tests cover:** the happy path; the error cases (correct messages, no crash);
the permissions (a non-member is refused, each role sees what it should); the interface states
(loading, empty, error).

**T6. A failing test is triaged.** A bug in the code goes to whoever owns that code, with the
detail. A bug in the test is fixed in the test.

**T7. The full suite is the session's, sized on the free memory.** On a machine that several
sessions share, the full unit suite runs through the launcher section 10 names, which reads the free
memory and picks the number of worker processes (per-worker cost plus a margin, capped), and refuses
to start below a minimum: then say at the top of the message how much memory to free, or wait for
another session's run to end. Never a raw runner call, never a slowed run forced through. One test
file runs through the single-file command of section 10. An agent never runs the full suite. Why: a
full run at maximum parallelism on a machine with one gigabyte free crashed the editor twice.
