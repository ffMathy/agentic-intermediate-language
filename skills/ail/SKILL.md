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
node Name : kind   level: product|experience|system|specialist   @tag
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
| product | anyone | plain sentences; each claim ends `refined-by: Node` |
| experience | design, QA, product | glossary words, Given/When/Then, look and copy |
| system | engineers | types, contracts, `expr => expected` examples, decisions |
| specialist | experts | invariants and algorithms |

A child is never less detailed than its parent. Jargon and code notation are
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
the code is built from it, in full. A node's own checks (its tests, its screens,
its end-to-end check) run only when something they test changed since they last
passed: its spec, its code, its checks, a node it uses, or a file no one node
owns (the app's own code, the config). Each pass is recorded in `ail.lock.json`,
so commit the lock: then a teammate and CI run nothing that was already checked.
`--force` runs every check. A build passes only when every check that had to run
ran and passed, the end-to-end checks included. One that could not run (no
`run.app`, a missing tool, a model or a display it needs) fails the build:
install what it needs or say exactly what is missing. Never call such a build
passing, and never offer to skip checks because they are slow or need setup.
Never run checks that nothing changed for, in CI or anywhere: a CI job of its
own that runs every check, or a test task that runs them all, is wrong.

**A STOP question.** The compiler refused to guess. Answer the question in the
spec (an example, a tie-break, or a `free` entry), then rebuild. Never answer
it in code.

**Review a change.** `ail_show` with `changes` lists the nodes whose meaning
changed, grouped by level, with their why chains and every node a contract
change reaches. For each node, ask:
- Is every new behaviour pinned?
- Does every decision have a `because`?
- Did `free` grow?
- Is every product claim still refined?

Screens are compared too: every build has a model check the final screen of
each scenario of a node's derived check against the node's `look` and `copy`.
The screenshots are beside the spec, in `shots/`. End-to-end checks take none:
they prove behaviour. A screen that is wrong while every check passes means
the `look` is missing something. On pull requests, the GitHub Action
posts the review with screenshots as a comment.

**Open or update a pull request.** Whenever you open a pull request for a
change to an AIL project, or push more commits to one, its description gets
a map of the nodes it changes and every check of the build, whether or not the
repository runs the GitHub Action:
1. Run `ail_build` with `since` set to the branch the pull request merges
   into (e.g. `origin/main`), and make sure it passes. It runs only the checks
   of the nodes the change affects (changed in the spec, in their code or
   checks, or in a target setting, token or term they use; the nodes that
   use a changed contract; and every node whose end-to-end check reaches a
   change). A change to a node's code or `how` doesn't reach the nodes that
   use it, and a `why` alone reaches nothing. So the description lists only
   those. Code written by hand belongs to the nodes whose `sources` name it
   by path. A change no one node owns (the config, the package manifest, code
   no node's `sources` names) runs everything; the project's documentation
   (README, licence, changelog) runs nothing. Commit what it wrote, the screenshots in each spec folder's
   `shots/` included, and push.
2. Call `ail_show` with `map` and the same `since`. It returns the map: a
   callout for each contract change and every node it reaches, a Mermaid graph
   of the changed nodes with their ancestors, what they use and what uses
   them, and a table with one row per changed node (its level, its path in the
   tree, what it uses, who uses it, and where it moved from), each node linked
   to its file at the pushed commit. Lines starting with `!` work as in step 3.
   In the description, replace the block between `<!-- ail-map:<project> -->`
   and `<!-- /ail-map:<project> -->` with it exactly as returned, or add it
   just before the project's checks section (else at the end). Never shorten,
   redraw or summarize it.
3. Call `ail_show` with `checks`. It returns the section: one collapsible
   block per check with screens or a failure, each test with ✅ or ❌ and,
   under it, the screen it ended on (an `<img>` linked at the pushed commit),
   and one line for the checks that passed without screens. Lines starting
   with `!` come first when something is off (say, the commit isn't pushed).
   Fix that and run it again. Never put those lines in the description.
4. In the description, replace the block between
   `<!-- ail-checks:<project> -->` and `<!-- /ail-checks:<project> -->` with
   the section exactly as `ail_show` returned it, or add it at the end if it
   isn't there. Copy it whole: every line and every `<img>` tag. Never
   shorten, summarize or rewrite it, and never drop the images: the screens
   are the proof a reviewer looks at, and a count of screens proves nothing. Leave the rest of the
   description as it is, the other projects' sections included. The GitHub
   Action writes the same blocks, so whichever runs last wins.

Do this for every AIL project the pull request changes.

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
creates test data through the app's own API, never its database. Each flow gets an end-to-end check in
`checks/e2e/` that drives the app with what suits it (a browser, a simulator,
a process), written in the target's language and test framework; for a
language other than TypeScript, `tests` in `ail.config.json` says where the
checks live and the command that runs one and writes a JUnit report, and `ail_adopt` proves the spec describes the app. Then it records `run.app` (a copy of
`run.legacy`, until the target changes), so every build runs the same checks against the app.
End-to-end checks take no screenshots: every node with a `look` is pictured by
its derived check, which renders the app's own code (as the target's
`test harness` says) when ail doesn't build it.
