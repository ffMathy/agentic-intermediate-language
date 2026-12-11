---
description: Bring an existing app under AIL - write its spec from its people, its tickets, the running app and its code, then prove the spec describes it
argument-hint: "[where the app's code is] [a part to adopt, or none for the whole app]"
---
Bring an existing app under AIL, in reverse: the app exists, and you write
the spec that describes it. Adopt the whole app, unless the arguments or the
user name a part of it: then adopt only that part. Either way, work through it
one slice at a time (a screen, a flow or a rule), taking each slice through the
steps below and proving it before starting the next, and keep going until
every part is covered. Arguments: "$ARGUMENTS": where the app's code is, and
optionally the part to adopt. Ask where the app's code is if that's missing.

Follow the `ail` skill for how nodes are written. On top of it:

0. **Find out how to run it.** Work out for yourself what kind of app it is
   (web, mobile, desktop, CLI or API) and how it starts. Look in its README,
   package scripts, Makefile, Dockerfile and compose files, CI config, and
   Xcode or Gradle projects. Start it and see it run. Then record that in
   `ail.config.json` under `run.legacy` (when you don't, `ail_adopt` has a
   model work it out the same way, and saves what starts it):
   - `start`: the shell command
   - `cwd`: where to run it, relative to the AIL project
   - `ready`: a URL that answers, or a shell command that exits 0 once the app
     is up
   - `url`: for a web app, where the agent opens it in a browser to perform
     scenarios (when `ready` is not that URL). An app with no URL is a
     desktop app: the agent works its windows on an X display, by pointing,
     clicking and typing. ail starts a virtual one (Xvfb) and gives the app
     `DISPLAY`, unless `display` names one that already runs; the app is
     ready once it shows a window, unless `ready` says otherwise
   - `timeout`: how long to wait, in seconds
   - `env`: what the app and its seed need, such as where its backend listens

   Also start what it depends on: a backend, a database, a queue, another
   service. Find each in its README, compose files, scripts and config, and
   record it under `run.legacy.services` (each with `start`, `cwd`, `ready`
   and `env`, started in order before the app). If something can't run
   locally yet, make it possible: add what's missing, such as a compose file
   for its database, a local config or a start script, as development tooling
   next to the app. Ask only for what this machine truly lacks, such as a
   simulator, a device or a secret, and say exactly what.

   Test data belongs to the use case, and the scenario already says what it
   is: its Given. When the outcome depends on the values, write them into the
   Given ("Given a basket with a 199 kr lamp and a 499 kr rug, Then the total
   reads 698 kr"). When it doesn't, leave them out and let the agent choose.
   No test code is written for it: the agent that performs a scenario creates
   its data at its start, through the app's own screens. Never write to the
   database directly: data made the way users make it is valid, passes the
   app's own rules, and keeps working when the storage changes. Only what every
   scenario needs, such as a user to log in as, goes in `run.legacy.seed`, a
   command that runs once the app is ready, through the same official
   interface.
1. **Why: from people and tickets.** Search the task tracker your connectors
   reach (Asana, Jira, Linear, GitHub issues), plus PR descriptions, commit
   messages and docs, for the reasons behind the slice. Then ask the user
   about what is still unclear, a few questions at a time, the way you would
   interview its owner. Write each reason into a `why`. A reason nobody can
   confirm is written as `because "unknown, confirm with the owner"`: never
   invent one. Every build lists these until someone answers them.
2. **What: from the running app.** Drive the app through the slice with
   whatever suits its platform:
   - Playwright for the web
   - Appium, Maestro or XCUITest/Espresso on a simulator or emulator for
     mobile
   - a spawned process for a CLI
   - HTTP for an API

   Go through every screen, control, message and error path. Write what you
   see as scenarios, with the exact text in `copy` and the layout in `look`.
   Record behaviour as it is, quirks included. If something looks like a bug,
   keep it, and add a `because "unknown, confirm with the owner"` asking
   whether to keep it.
3. **How: from the code.** Read the code behind the slice for what the app
   doesn't show: data shapes, rules, edge cases, tie-breaks, timing. Turn real
   inputs and outputs into `expr => expected` examples, and the decisions worth
   keeping into `how`. Write it all in AIL notation
   ([docs/language.md](../docs/language.md)), never in the old app's
   language: its interfaces become `type Name = { … }` records, its types
   become `text`, `integer`, `list of T`, `T or nothing` and `later T`, its
   null becomes `nothing`, and its lambdas and query chains become words.
   The spec must compile just as well to another language, which is the point
   of a migration.
4. **Sources.** Give each node a `sources` section listing where its claims
   came from: ticket links, interview answers (who, and when), screens, and
   code paths. It is kept for review and never compiled. Name each code file
   by its path from the project's root (`src/Core/Mail.cs, Store.cs` names
   both files in `src/Core/`): a change to a file a node names runs only that
   node's checks again, and those of the nodes that use it, while a change to
   code no node names runs every check again.
5. **Prove it on the old app.** Write no test files. Call `ail_adopt`: it
   starts the app's services and the app as `run.legacy` says (give the URL
   it answers at as `ready`, or `url`), runs its baseline seed, and has an
   agent perform the scenarios of every node with a `look`, every flow and
   the root in it (in a browser, or on the desktop app's display): it finds
   each node where the app shows it,
   sets up each Given through the app, does the When, and judges each Then,
   saving a screenshot of every step beside the node's spec, in `shots/`.
   Then it stops the app. A scenario that fails means the spec is wrong about
   the app: fix the spec, never the app. A STOP question means the agent
   could not perform a scenario without guessing (the app never shows that
   state, say): answer it in the spec. Nodes with no look that are neither
   flows nor the root (rules, reducers) are proven by the scenarios of the
   nodes that use them. When everything holds, the spec describes the app,
   and `ail_adopt` records every node in the lock file as built by the
   existing app, and records `run.app` as a copy of `run.legacy`: the
   existing app is what `ail build` makes until the target changes. A later
   `/ail:build` only builds what changes, and has the agent perform the
   scenarios of whatever a change reaches in the app again, with a model
   comparing the screens with each node's `look`.
6. **Report.** Report the nodes written, what `ail_adopt` says, and every
   open question, each with who could answer it. If `ail_adopt` suggests
   `.gitattributes` lines, ask the user whether to add them. They mark the
   generated code, the lock file and everything in each spec folder's
   `shots/` as generated, except each scenario's `README.md`: all stay
   committed, but GitHub collapses them in pull request diffs, so review is of
   the spec and the scenarios' READMEs. If the user agrees, add them to the
   `.gitattributes` at the repository's root.

To move to another technology afterwards:
1. Change the root's `target` and run `/ail:build`.
2. Find out how the new app starts, and point `run.app` at it (until then it
   starts the existing app).
3. From then on, every build has the agent perform the same scenarios in the
   new app, which proves it behaves like the old one.
