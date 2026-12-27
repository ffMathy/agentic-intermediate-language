# The AIL language

This is the definition of AIL: what a spec file may contain, what each part
means, and the one notation every spec uses for types, signatures and values.
`ail build` enforces it. A spec that breaks a rule here fails the build with
the rule's code, given in brackets below (for example `[unknown-section]`).

AIL is written for every target at once. The same spec can be compiled to
TypeScript today and to C#, Swift or Python tomorrow, so it never uses any
programming language's syntax or conventions. It has its own small notation
(below), and each compiler translates it into its target's own conventions:
its types, its naming, its collections, its way of handling absence and
results that arrive later. How the target spells things is said once, in the
`target` block, and nowhere else.

## 1. Files

- A spec is every `*.ail.md` file under the project's `specRoot` (`ail.config.json`).
- Only fenced blocks tagged `ail` carry meaning. Everything else in the file
  is Markdown commentary for people, and no compiler reads it.
- Inside a block, a line at column 0 starts a **statement**, and the indented
  lines below it are its body. A body is a list of **sections**: a keyword at
  the body's base indent, its inline text, and more-indented continuation
  lines.
- `;` after whitespace, outside double quotes, starts a comment that runs to
  the end of the line.
- A spec file holds one node `[one-node-per-file]`, which may come with the
  project's `target`, `catalog` and `glossary` blocks, and a folder holds one
  spec file `[one-file-per-folder]`. So every node has a folder of its own,
  named after it: `open-picker/open-picker.ail.md` for `OpenPicker`.
- Folders mirror the tree: a node's folder is in its parent's folder or below
  it `[misplaced-node]`, and generated code mirrors the folders.
- A node's proof screenshots are kept in its folder's `shots/`: the screen
  each scenario ended on when an agent performed it in the app, and the steps
  that led there. `ail build` writes them. So no spec folder may be called
  `shots` `[reserved-folder]`.

## 2. Statements

There are four statements `[parse]`.

### `target`
Settings, one per section: `code`, `libs`, `styling`, `path.<kind>`,
`path.stage` and `path.parts` with `stage` and `parts` (the parts site, see
Checks), `generated`, `tokens-css`, `tests` and any convention the project wants
every compiler to follow (naming, exports, state, effects, comments,
formatting). This is the only place a programming language, a framework or a
library is named. A project has one target `[no-target]`.

A path may use `{dir}` (the node's folder), `{kebab}` and `{name}` (the
node's name as written, in UpperCamelCase) `[unknown-placeholder]`.

Checks are bun tests in TypeScript unless the target says otherwise. A target
in another language names its own `[checks-incomplete]`:
- `checks.path`: where a node's check goes, e.g.
  `tests/App.Tests/{dir}/{name}Tests.cs`
- `checks.run`: the command that runs it, from the project folder; `{files}`,
  `{name}`, `{kebab}` and `{dir}` are filled in, and exit code 0 passes, e.g.
  `dotnet test --project tests/App.Tests -- --filter-class "*.{name}Tests"`
- `checks.path.<kind>` and `checks.run.<kind>`, optionally: the same for the
  nodes of one kind, e.g. `checks.path.view` in a test project that can
  render the UI toolkit's views
- any other `checks.` setting, such as `checks.harness`: what the checks
  are given to work with, e.g. a harness that runs the app's views
- `replay.path` and `replay.run`, optionally: where a node's replay goes and
  the command that runs it (see the agent below), e.g.
  `tests/App.Replays/{dir}/{name}ReplayTests.cs` and
  `dotnet test --project tests/App.Replays -- --filter-class "*.{name}ReplayTests"`,
  in a test project that references Playwright for its language. A target
  in TypeScript needs neither: its replays are bun tests beside its checks.

A `checks.` setting describes the checks only: changing it rebuilds no
module, and checks are re-derived only when their node's spec changes.
Changing one runs every node's checks again.

A node is built with only the target settings, tokens and glossary terms it
uses, so changing one rebuilds only the nodes that use it. `path.*` and
`generated` settings are not conventions of any node's code: changing them
moves files, and rebuilds nothing on that account. A node's code reaches
design tokens by name when there is a `tokens-css`, so a token's new value
rebuilds nothing; the nodes that name it are verified again, by an agent for
those with a look.

Its examples are then written into that check alongside the scenarios (see
Checks), since they can't be translated mechanically into its language.

### `catalog`
`tokens` followed by `name=value` pairs: the design tokens, the only values a
`look` may use `[unknown-token]`.

### `glossary`
One `term <word> plain "<everyday meaning>" formal <meaning in AIL notation>`
per line. A plain-language level uses these words instead of jargon.

### `node`
```ail
node Name : kind   level: 1-product|2-experience|3-system   @tag …
```
- `Name` is a word in UpperCamelCase, unique in the project.
- `kind` is one of:
  - `system`: the root, with an `entry`
  - `flow`: a stateful part that runs a use case
  - `view`: what is shown
  - `data`: types and the functions that make them
  - `fn`: logic
  - `library`: groups shared nodes and is never compiled
- `level` says who reads the node `[missing-level]`. It is written with its
  depth first, from `1-product` down to `3-system`, so nobody has to
  remember the order `[level-depth]`. A child is never less detailed than its
  parent `[level-order]`.
- The tag `@existing` marks a node that describes code written by hand, not
  by ail: a framework's types, platform code, the parts of an adopted app that
  stay as they are. It is never compiled. The nodes that `use` it see its
  `what`, like any dependency's, and use the code it describes, so it states
  one `[existing-without-contract]`.

| level | reader | language |
|---|---|---|
| 1-product | anyone | plain sentences; a claim ends `refined-by: Node` once a node makes it true |
| 2-experience | design, QA, product | glossary words, Given/When/Then, look and copy |
| 3-system | engineers | AIL notation: types, signatures, examples, decisions, invariants and algorithms |

Product and experience prose has no code notation at all
`[code-in-plain-level]`. Notation goes in `look`, `copy` or `binds`, or one
level down.

## 3. Sections

A node has these sections and no others `[unknown-section]`.

| section | holds | contract? |
|---|---|---|
| `why` | the reason the node exists, ending `<- Ancestor` | read by compilers, not checked |
| `what` | the observable contract (section 4) | yes: examples, scenarios and verify items are its checks |
| `how` | decisions: `decide …`, `because …`, `rejected … because …` | followed literally |
| `look` | layout and visuals, in tokens and component nodes | yes: screenshots are judged against it |
| `copy` | `key "user-visible text"`, verbatim | yes |
| `binds` | what connects a view to logic: `props`, `state`, `events` and named hooks into the platform | yes |
| `free` | `[ a, b ]`: the only choices left to the compiler | the whitelist |
| `uses` | nodes whose `what` this node depends on | dependency graph |
| `children` | nodes that refine this one | review tree |
| `verify` | properties a scenario can't show: a derived check, or an agent in the app for a node with a look, a flow or the root | yes |
| `entry` | the node a `system` starts with | |
| `sources` | where the claims came from: tickets, interviews, screens, code | provenance: never compiled or judged; the code files it names by path are the node's own, so a change to one runs only its checks again (and those of the nodes that use it) |

A node sees only the `what` of the nodes it `uses`, never their `how`. For a
node written by hand (`@existing`, or adopted from an existing app), it also
sees the public surface of the code its `sources` names: each declaration,
without its body, so the names and signatures it calls are not guessed.

A node's `why`, its level and the reasons for its decisions (each `because`,
and a `rejected` alternative's `because`) are intent: changing them rebuilds
nothing and runs no check again, since the code still does what the spec
says. A build says once which nodes' intent changed; `ail build <Node>
--force` rebuilds one with it.

## 4. `what`

`what` is a list of items. An item is a line at the section's indent plus
the lines indented under it. Each item is one of these:

- **A claim**: a sentence. At the product level it ends `refined-by: Node, …`,
  naming the nodes that make it true. A product claim without one is open
  work: wanted, not yet designed. Writing it needs no node names, so whoever
  owns the product can add it; whoever breaks it down adds the `refined-by`.
  It checks nothing and fails no build, and every build lists it until it is
  refined `[open-claim]` (a warning).
- **A type**: `type Name = <type>` (section 5). It is exported.
- **A signature**: `name(param: Type, other: Type = default) -> Type`,
  optionally followed by `— what it does`, or by indented lines that say
  how it behaves. It is exported.
- **A constant**: `NAME: Type = value`. It is exported.
- **A scenario**: `Scenario: <title>` with indented `Given`, `When`, `Then`
  and `And` lines.
- **`examples`**, with one `expression => expected` per indented line
  `[example-syntax]`. Each one is an executable check.
- **`probes`**, with one expression per indented line: inputs whose answer
  the spec doesn't pin yet, listed so a reviewer sees the gap.

There is no other label `[unknown-label]`. In particular there is no
`exports`: every type, signature and constant written in `what` is the
node's public surface, and a helper that isn't named there is private (list
`helper names` under `free` if their names are the compiler's choice).

## 5. The notation

The notation is the same in `what`, `how`, `binds` and `verify`. It never
uses a programming language's syntax `[target-syntax]`.

### Types
| AIL | means |
|---|---|
| `text` | a string of characters |
| `number` | any number; `integer` for whole numbers |
| `boolean` | `true` or `false` |
| `duration` | a length of time, written `40 ms`, `3 s`, `5 min` |
| `time` | a moment, written `2026-11-20 12:57:21` |
| `bytes` | raw binary content |
| `nothing` | no value |
| `list of T` | an ordered list |
| `set of T` | an unordered collection without duplicates |
| `map of K to V` | a lookup from keys to values |
| `T or nothing` | a value that may be absent; `T?` is short for it |
| `"a" \| "b"` | one of these values (a choice) |
| `A \| B` | one of these types |
| `{ field: T, other?: T }` | a record; `?` marks a field that may be absent |
| `{ kind: "won", mark: Mark } \| { kind: "draw" }` | a tagged choice |
| `(T, U) -> V` | a function |
| `later T` | a `T` that arrives later (in a target: a task, a promise, a future, a suspending call) |
| `Name` | a type defined with `type`, or a node |

A record may hold functions, which is how a role that several things fill is
written:
```
type Action = { id: text, order: integer, title(item: Item) -> text, run(item: Item, context: Context) -> later nothing }
```

### Signatures
```
name(param: Type, other: Type = default) -> Type
Owner.name(param: Type) -> Type          — a function that belongs to Owner
```
Results that arrive later are `-> later T`. A function that returns nothing
says `-> nothing`.

### Values
- `"text"`, `42`, `-1.5`, `true`, `false`, `nothing`, `40 ms`
- `[1, 2, 3]` (a list), `{ kind: "won", mark: "X" }` (a record)
- `name(args)` (a call), `a.b` (a field), `list[0]` (the first element; lists
  count from 0)
- `a is b` (the same value; for records and lists, the same object),
  `is not`, `and`, `or`, `not`, and arithmetic `+ - × /` with `<`, `≤`,
  `>`, `≥` for comparisons
- `the same game object`: identity, when it matters, is said in words

### Examples
`expression => expected` compares by value: two records are equal when their
fields are. To name a value both sides use, add `where` after the expected
value:
```
reduce(g, { type: "place", index: 4 }) is g => true   where g = play([4])
```
Examples run mechanically: the toolchain translates them from this notation
into the target's language, so they need no model and never drift.

### Names
Write names as the spec's concepts, in lowerCamelCase for functions, fields
and parameters, UpperCamelCase for types and nodes, and UPPER_CASE for
constants. The compiler spells them the way the target's naming convention
does, mechanically (`boardFrom` stays `boardFrom` in TypeScript and becomes
`board_from` in Python and `BoardFrom` in C#), so every node and every test
compiled for that target agrees on them.

### What is never written
| not this | but this |
|---|---|
| `string`, `int`, `bool`, `double`, `void`, `any` | `text`, `integer`, `boolean`, `number`, `nothing` |
| `null`, `undefined`, `nil`, `None` | `nothing` |
| `Cell[]`, `List<Cell>`, `IEnumerable<Cell>` | `list of Cell` |
| `Task<bool>`, `Promise<T>`, `async` | `later boolean`, `later T` |
| `interface IAction { … }`, `class`, `enum` | `type Action = { … }`, `type Size = "small" \| "large"` |
| `public`, `private`, `static`, `readonly` | nothing: what is in `what` is public |
| `items.Select(a => a.Id)`, `.map(…)` | `the ids of items, in order` |
| `a == b`, `&&`, `\|\|`, `!` | `a is b`, `and`, `or`, `not` |
| `useState(false)`, `React node`, `new Settings()` | `state copied: boolean, starting at false`, `a rendered view`, `defaultSettings()` |
| `const x = …`, `import …` | `X: Type = value`; dependencies go under `uses` |

Platform concepts are not language syntax. A web view's `binds` may say
`aria-label`, `role tab` or `a link to "#journey"`, and a CLI's `what` may
name an exit code, because those are what the user meets on that platform.
How a framework holds them (hooks, components, signals) is the target's
business.

## 6. `binds`

`binds` connects a view to logic in the same notation:
```
props    label: text, options: list of { value: text, label: text }, value: text, onChange(value: text)
state    reader: "stakeholder" | "design", starting at "stakeholder"
events   click sets reader; ArrowRight picks the next reader, wrapping
```
`props` are a view's inputs, `state` is what a flow keeps between events
(with its starting value), and `events` are what the user does and what it
changes. A prop that holds other views is typed `a rendered view` (or, for
what sits inside a view, `children`). Other keys name a hook
into the platform (`svg`, `hash`, `tablist`) and say what it does in words.

## 7. Checks
- An example is compiled into a test for the node. For a target with its own
  `checks.path`, it is written into the node's derived check instead, one
  test per example.
- A node with no `look` that is neither a flow nor the root (a rule, a
  reducer, a store) has a derived check: each scenario and each `verify`
  item becomes a test in `checks/`, derived once and pinned to the spec's
  hash.
- A node with a `look`, a flow and the root have no test code at all, and no
  end-to-end files. Whenever one needs verifying again (`ail build` runs the
  checks of what changed since they last passed), an agent performs its
  scenarios and `verify` items in the running app, started as `run.app` in
  `ail.config.json` says (`run.legacy` while adopting): it opens the app,
  finds the node where the app shows it, sets up what each Given describes
  through the app itself (the test data, the state), does what the When
  says, and decides whether every Then holds. It answers with one action at
  a time. A web app (its `run` gives a URL, as `url` or a URL `ready`) opens
  in a browser, where the agent sees the screen and the page's accessibility
  tree. Any other app is a desktop app: ail starts it on an X display (a
  virtual one, Xvfb, unless `display` or `DISPLAY` in its `env` names one
  that runs) and gives it `DISPLAY`; it is ready once it shows a window,
  unless `ready` says otherwise. There the agent sees the whole screen and
  the windows open, and points at what it clicks, types into, scrolls or
  drags, which ail carries out with `xdotool`. When `run` doesn't say how
  to start the app, a model works it out from the project (its files, its
  README, its scripts), ail tries what it answers, tells it what went wrong
  until it starts, and saves it in `ail.config.json`.
  A scenario it can't perform without guessing is a STOP question for the
  spec, like the compiler's. A scenario this machine can't perform at all
  (it needs another platform, a system feature, hardware or a service the
  machine lacks; the agent is told which machine it is on) is left for
  elsewhere: the node's other scenarios run, the build doesn't fail on it,
  and the lock records it as owed, with the platforms that tried. The build
  output and the pull request's checks list it (⏭️), and a build on a
  platform not yet tried performs it; what held on any platform at the same
  spec counts as held. A scenario whose title ends with platform tags
  (`Scenario: files copied over Remote Desktop are kept  @windows`; also
  `@macos`, `@linux`) is performed only there, and left for elsewhere on any
  other machine without asking a model; the tags are not part of its name.
  One it has not decided after 30 actions fails;
  `actions` in the app's `run` gives it more (at most 100), for an app whose
  scenarios set up their data with tools or move through menus and windows.
  In a browser, the steps of a scenario that passed (kept beside its screens
  as `actions.json`) become the node's **replay**: a test generated in the
  target's language (written by ail for TypeScript, translated by a model
  for another language with Playwright's binding for it), pinned to those
  steps. The next build runs it first, with the target's runner, and a model
  judges each scenario's Then on the screens it saved: one call, not one per
  action. A scenario whose replay breaks, or whose Then doesn't show on its
  screens, is performed by an agent again, and its new steps write the
  replay again. Its README says which did it.
- **Time** is ail's to move where the app has a clock. Two scenario steps are
  ail's, not the agent's: `Given the time is 02:46` (also `2:46 AM`, or with a
  date, `2026-11-20 02:46`) sets the app's clock before the agent starts, and
  `When 1 h passes` (also `And 5 min pass`, `When an hour passes`; any
  duration in the notation, or in words) lets that much time pass at once,
  with every alarm and job the app would run on the way. ail carries them out
  with the shell commands of the app's `run.<app>.clock` in `ail.config.json`:
  `set`, given `{date}`, `{clock}` and `{time}`, and `pass`, given `{ms}`,
  `{seconds}` and `{minutes}`. So no agent waits in real time, and a scenario
  starts at the same time of day on every run. An app with no clock has
  neither: its agent waits in real time, at most 15 s at a time, and lint
  warns about a scenario that moves time without one `[no-clock]`. A scenario
  whose clock ail moved is never replayed, since a replay can't move it.
- **A rule with numbers** (a threshold, a rounding, a limit, a length of
  time) is an `fn` node with examples, even when a screen shows it: every
  edge is then checked in seconds, with no app. The node that shows it `uses`
  it, and its scenarios show one case. Lint warns about a node only an agent
  checks whose decisions state such a rule and which uses no `fn` or `data`
  node `[rule-in-agent-check]`.
- **The harness** is what starts and drives the app for agents: its
  `run.<app>` spec in `ail.config.json` and the files its `harness` globs name
  (launch scripts, the test doubles the app runs on, the window it shows in).
  A change to it changes what no node does, so it reaches no node's checks.
  Its own check is the run spec's `smoke` command, which drives the harness
  without a model and exits 0 when it works: `ail build` runs it once the app
  is ready and before any agent starts (a failure stops the agents before they
  spend anything), and on its own, with no model, when only the harness
  changed. The lock records the harness's key once its smoke check passed;
  `ail owed` lists a harness changed since. A harness with no smoke check is
  checked only by the agents that perform in it: a change to it owes the
  checks of the nodes an agent performs there, and lint warns
  `[harness-without-smoke]`. The rest of `ail.config.json` still reaches
  every node. A run spec's `notes` tell every agent that performs in the app
  what its harness gives it beyond the screens: a panel that sets data up,
  the clock, what never to do.
- A part, a node the agent verifies whose `binds` lists `props` (a button,
  a layout, a code block), is performed in the app, where its users show it,
  or, when the target has one, on the **parts site**, which can set its
  props as each scenario's Given says. The parts site is a separate
  app that shows each part alone, one page per scenario (and `verify` item),
  at `<its URL>/<the part's spec folder>/<the scenario's slug>`, e.g.
  `/ui/stack/children-keep-their-order`, set up as the scenario's Given
  says; any other path lists every page. Nothing about it depends on a
  language or framework:
  - the compiler writes each part's **stage** with its code, at the target's
    `path.stage` (e.g. `src/gen/{dir}/{kebab}.stage.tsx`): the part on each of
    its pages, keeping what its events change as a user of it would, and
    showing what it reports through them where a Then is about it;
  - the root writes the parts site's entry with the app's, at the target's
    `path.parts`, serving every stage's pages;
  - the target's `stage` and `parts` settings say how, in its own terms,
    and concern only the parts and the root;
  - `run.parts` in `ail.config.json` says how to start it and where it
    answers, like `run.app` (a web target serves one page, such as
    `parts.html`, at every path); without it, a model works it out.
  The parts site is optional: a target with only one of `path.stage` and
  `path.parts` fails lint (`no-parts-site`).
- The agent's screens are the proof, committed in the node's `shots/`, a
  folder per scenario (`<nn>-<scenario>/`): the screen before each action it
  took (`step-<kk>.png`, and the screens it watched where the app moves by
  itself), the screen it decided on (`final.png`), and a `README.md` that
  tells the scenario with them: the scenario, whether it held and why, the
  test data the agent typed or made in the app, and every step with its
  screen. `shots.json` lists them. A model compares the final screens of a
  node with a `look` against its `look` and `copy`. A pull request's
  description shows each scenario's `README.md` in a block of its own; where
  that would be too long for the description, it links each scenario's
  `README.md` instead.
- A node the agent finds wrong is rebuilt once with what it found, and
  performed again (`--repairs N` for more rounds).
- When a node's scenarios all hold (and its screens match its look), the
  lock records it for what the node is now, with everything it uses. A
  build without a model (CI) trusts that record: a node it no longer holds
  for fails the build, since only an agent can verify it again.
- A node built by hand (adopted, `@existing`, or of a kind the target has no
  path for) is verified the same way: the agent performs its scenarios in
  the app that builds it.

## 8. Editors

[`editors/vscode`](../editors/vscode) holds a TextMate grammar for this
language (`source.ail`) and the VS Code extension that uses it. It colors
`.ail.md` files and every ```` ```ail ```` block in Markdown.
