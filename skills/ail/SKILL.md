---
name: ail
description: Work with AIL (*.ail.md), the why/what/how specification that agents compile into code. Use when adding or changing a feature in a project with ail.config.json, answering a STOP question from the compiler, reviewing a change to *.ail.md files, or bringing existing code under AIL. Edit the spec, never the generated code.
---
# AIL

An AIL spec is a tree of nodes. Each node says **why** it exists, **what** it
does observably, and **how** its key decisions were made. Detail is delegated
to children. People review the spec; generated code (the target's `generated`
paths) is never edited by hand, and hooks block attempts to.

Tools: `ail_show` looks at the spec (the tree, a node, or what changed) and
at the last build's checks (`checks`, for a pull request's description); `ail_build` builds it, then checks what changed (the `build`
command calls it: `/ail:build` in Claude Code); `ail_adopt` checks a running app against the spec.

## Node shape
```ail
node Name : kind   level: 1-product|2-experience|3-system   @tag
  why       rationale   <- AncestorName
  what      the observable contract: claims, types, signatures, constants, Scenario: …, examples, probes
  how       decide X
              because Y
              rejected Z because W
  look      layout and visuals, in design tokens and component nodes
  copy      key "user-visible text"
  binds     props, state and events that connect a view to logic
  free      [ the only things the compiler may choose ]
  uses      nodes whose contract this one depends on
  children  nodes that refine this one
  verify    properties that need a derived check
  sources   where the claims came from (tickets, interviews, screens, code); for review, never compiled
```
Kinds: `system` (the root, with `entry`), `flow`, `view`, `data`, `fn`, and
`library` (groups shared nodes; it is never compiled).

The project's root file also holds:
- `target`: what to generate and the conventions every compiler follows,
  including language, structure, naming, styling, and where each kind of node
  is written (`path.view src/gen/{dir}/{kebab}.tsx`)
- `catalog tokens`: the design tokens, the only values `look` may use
- `glossary`: domain words with a plain and a formal meaning

Components (buttons, layout boxes, text styles) are ordinary nodes, usually
in a `library`. A `look` that mentions one must list it under `uses`.

## One notation, for every target
A spec never uses a programming language's syntax or conventions: the same
spec compiles to TypeScript, C#, Swift or Python, and each compiler translates
AIL into its target's own types, naming and idioms. The full definition is
[docs/language.md](../../docs/language.md); in short:
- types: `text`, `number`, `integer`, `boolean`, `duration`, `time`, `bytes`,
  `list of T`, `set of T`, `map of K to V`, `T or nothing` (`T?`),
  `{ field: T }`, `"a" | "b"`, `(T) -> U`, and `later T` for a result that
  arrives later
- values: `nothing`, `[1, 2]`, `{ kind: "won" }`, `40 ms`; `is`, `and`, `or`, `not`
- `binds`: `state reader: text, starting at "stakeholder"`, never a framework's
  hook. The framework is named once, in `target`
- never `string`, `int`, `null`, `T[]`, `List<T>`, `Task<T>`, `interface`,
  `public`, lambdas, `.Select(…)` or `.map(…)`, `==` or `&&`

A node's sections are only those above, and `what`'s only labels are
`examples` and `probes`. `ail build` rejects anything else
(`unknown-section`, `unknown-label`, `target-syntax`).

## Levels: who reads what
| level | reader | language |
|---|---|---|
| 1-product | anyone | plain sentences; a claim ends `refined-by: Node` once a node makes it true |
| 2-experience | design, QA, product | glossary words, Given/When/Then, look and copy |
| 3-system | engineers | types, contracts, `expr => expected` examples, decisions, invariants and algorithms |

A product claim without `refined-by` is open work: someone wants it and no
node makes it true yet. It is a warning (`open-claim`), not an error, so a
product owner can add one without knowing the tree. To build it, write the
nodes that make it true, then add `refined-by`. Never remove an open claim to
silence the warning.

A level is written with its depth first (`level: 2-experience`). A child is
never less detailed than its parent: its number is never smaller. Jargon and code notation are
lint errors in product and experience prose. Put notation in `look`, `copy`
or `binds`, or move it one level down. Define domain words once in the
`glossary`.

## Folders, splitting and reuse
- The spec lives in its own folder (the config's `specRoot`, usually `ail/`),
  with nothing else in it. Generated code and checks sit outside it.
- A node lives in its parent's folder or below it, so the folders read like the
  tree. Generated code mirrors the folders.
- A node over the size budget gets split into children in a subfolder named
  after it.
- Code that stays hand-written (a framework's types, platform code, the parts
  of an adopted app that aren't rebuilt) gets a node tagged `@existing` with
  its `what`: never compiled, but the nodes that `use` it see its contract.
- To share a node, give it one owner (a `library` node, e.g. `board/`) and
  list it under `uses` everywhere it's needed. Never give it two parents.

## Pinning behaviour, so every model writes the same thing
- Examples are the cheapest pin: `evaluate(boardFrom("XXX/OO_/___")) => { kind: "won", mark: "X", line: [0, 1, 2] }`.
- Name every export, with its signature, that a dependant or a test will use.
  Write it straight into `what`, in AIL notation (there is no `exports`
  label): `type Action = { id: text, order: integer, run(item: Item) -> later nothing }`,
  `available(item: Item) -> list of Action`, `LINES: list of list of integer = […]`.
- Whenever more than one answer is correct, state the tie-break.
- When a scenario's outcome depends on its data, put the values in its Given
  ("Given a basket with a 199 kr lamp and a 499 kr rug, Then the total reads
  698 kr"). When the outcome doesn't depend on them ("Given a full basket"),
  leave them out: the test chooses. Test data has no section of its own; the
  scenarios are its one source of truth.
- `free` is a whitelist. List suspected gaps under `probes`.
- Give every decision a `because`, and record the real alternatives as `rejected`.

## Workflows
**Change behaviour.** Edit the `.ail.md` file. Start at the highest level the
change affects and refine downwards. A spec file holds one node, and a folder
one spec file: a new node gets a folder of its own inside its parent's,
named after it (`new-game-button/new-game-button.ail.md` for
`NewGameButton`). Its screenshots go in that folder's `shots/`. The post-edit hook lints the spec. Then
run `/ail:build`, which ends by checking what changed.

**A build checks what changed.** `ail build` always checks the spec and that
the code is built from it, in full. A node's own checks (its tests, or an
agent performing its scenarios in the app) run only when something they test
changed since they last passed: its spec, its code, its checks, a node it uses, or a file no one node
owns (the app's own code, the config). Each pass is recorded in `ail.lock.json`,
so commit the lock: then a teammate and CI run nothing that was already checked.
`--force` runs every check. A build passes only when every check that had to run
ran and passed, the agent's included. One that could not run (no `run.app`, a
missing tool, or no model for the agent) fails the build:
install what it needs or say exactly what is missing. Never call such a build
passing, and never offer to skip checks because they are slow or need setup.
Never run checks that nothing changed for, in CI or anywhere: a CI job of its
own that runs every check, or a test task that runs them all, is wrong. CI
runs `ail owed` (no model): it fails when a node isn't built from its spec or
its checks are owed, for instance after a merge brought in a change no build
checked. A build with `--since` lists checks owed beyond what the change
affects (`! owed`); `ail build` without `--since` runs them.

**A scenario performed elsewhere.** The agent is told which machine it is on.
A scenario this machine can't perform at all (it needs another platform, a
system feature, hardware or a service the machine lacks) the agent leaves for
elsewhere, saying what it needs; the node's other scenarios still run, and the
build doesn't fail on it. The lock records it as owed, with the platforms that
tried; the build output and the pull request's checks list it (⏭️) with what
it needs. A build on a platform not yet tried performs the node again, and
what held on any platform at the same spec counts as held, its screens kept.
Tell the user which scenarios are owed and what each needs. Never leave a
scenario for elsewhere because it is slow or hard to set up here.

**A STOP question.** The compiler refused to guess. Answer the question in the
spec (an example, a tie-break, or a `free` entry), then rebuild. Never answer
it in code.

**Review a change.** `ail_show` with `changes` lists the nodes whose meaning
changed, grouped by level, with their why chains and every node a contract
change reaches. For each node, ask:
- Is every new behaviour pinned?
- Does every decision have a `because`?
- Did `free` grow?
- Is every product claim still refined, or deliberately open?

**Nobody writes tests for what a person sees.** A node with a `look`, a flow
and the root have no test code and no end-to-end files: whenever one needs
verifying again, `ail build` has an agent perform its scenarios in the running
app (`run.app`). It sets up each Given through the app (the test data, the
state), does the When, and judges every Then, screenshotting every step. The
screens are beside the spec, in `shots/`, a folder per scenario: the screen
before each click, typing or wait (`step-<kk>.png`), the screen it ended on
(`final.png`), and a `README.md` with the steps, the test data the agent made
and its verdict, so a reviewer sees how the agent got the app there. A model compares the final screens with the node's `look` and `copy`. A
scenario the agent can't perform without guessing comes back as a STOP
question: answer it in the spec. Never write a test file for such a node.
In a browser, the steps of each scenario that passed become the node's
replay, generated in the target's language (`replay.path` and `replay.run`
for a target not in TypeScript): the next build runs it first and a model
judges only its screens, so the agent performs only what the replay no longer
shows. The replay is generated: never edit it.
The app can be anything with a screen: a web app opens in a browser at the
URL its `run` gives, and an app with no URL is a desktop app, which the agent
works on an X display ail starts for it, by pointing, clicking and typing.
When `ail.config.json` doesn't say how to start the app, a model works it out
from the project and it is saved there once it starts.
A part (a node that takes `props`: a button, a layout) is performed in the app
where its users show it, or, when the target has a parts site, there: a
separate app that shows each part alone at `/<its spec folder>/<the scenario's
slug>`, set up as the Given says. The compiler writes each part's stage
(`path.stage`) and the parts site's entry (`path.parts`) like any code; write
the part's scenarios about its props, never about a page that happens to use
it.
Rules, reducers and other nodes with no look keep derived checks. Put every
rule a person states with numbers (a threshold, a rounding, a limit, how long
something lasts) in an `fn` node with examples, even when a screen shows it,
and have the screen's node `use` it: its edges are then checked in seconds,
where an agent would only see the cases its scenarios happen to show, slowly
(lint: `rule-in-agent-check`). Move time in a scenario with ail's own steps,
`Given the time is 02:46` and `When 1 h passes`, which ail carries out with
the app's `run.app.clock` commands; never have an agent wait for time to pass.
Build the harness first: give `run.app` a `smoke` command that drives the
app without a model, and `harness` globs naming the scripts and test doubles
it uses, so a fix to the harness owes that check alone, not every node's. Put
what an agent needs to know about the harness (how to set data up, the
clock) in `run.app.notes`, which every agent reads. A screen
that is wrong while every check passes means the `look` is missing something. On pull requests, you put the screenshots in
the description yourself (the `pull-request` skill).

**Open or update a pull request.** Whenever you open a pull request for a
change to an AIL project, or push more commits to one, follow the
`pull-request` skill in the same turn: build with `since` set to the branch it
merges into, commit and push what the build wrote (the screenshots in each
spec folder's `shots/` included), then put `ail_show` `map` and `checks` in
the description, exactly as returned, every `<img>` included. You write it;
no CI job does. Fill it
right away, while checks still fail or run, and again after every push.

Don't review generated code. If it's wrong, the spec is missing something.

**Bring an existing app under AIL** (`/ail:adopt`). Write the spec in reverse,
for the whole app unless the user names a part, working through it one slice
(a screen, a flow or a rule) after another, each proven before the next, until
every part is covered: the why from tickets and the people who own it, the what
from driving the running app, the how from its code, each node with
`sources`. Trace real values into examples. When nobody can confirm a reason,
write `because "unknown, confirm with the owner"`; never invent one. Find out
yourself how the app starts, whatever its platform, along with the services it
needs, and record it in `ail.config.json` under `run.legacy`, with a `seed` that
creates the baseline data through the app's own API, never its database. Write
no test files: `ail_adopt` has an agent perform the scenarios of every node
with a look, every flow and the root in the running app, and proves the spec
describes it. Then it records `run.app` (a copy of `run.legacy`, until the
target changes), so every build has the agent perform them in the app again.
