# Agent instructions

## In any AIL project (a folder with `ail.config.json`)

- The `*.ail.md` files are the source of truth. Generated code (the target's
  `generated` globs, e.g. `src/gen/**`) is never edited by hand: hooks block
  it, and `ail build` reports it.
- A spec file holds one node, and a folder one spec file. A new node gets a
  folder of its own, named after it: `new-game-button/new-game-button.ail.md`.
- To change behaviour, change the spec, then build: the plugin's `build`
  command (`/ail:build` in Claude Code), or `ail build` in a terminal.
- If the spec leaves something open and it isn't in `free`, stop and ask for a
  spec change. Never guess in code.
- Before finishing, `ail build` (or `/ail:build`) must pass: it compiles what
  changed, checks the spec and the build in full, and runs the checks of what
  changed since they last passed. For a node with a look, a flow or the
  root, that is an agent performing its scenarios in the running app
  (`run.app`: a web app in a browser, any other on an X display; a model
  works it out when the config doesn't say), or, for a part (a node that
  takes props) in a target with a parts site, there (`run.parts`), which
  shows each part alone, one page per scenario,
  screenshotting every step: nobody writes test code for them. In a browser,
  a passing scenario's steps become a generated replay in the target's
  language, which the next build runs first; the agent performs only what the
  replay no longer shows.
  Commit `ail.lock.json`, which records each pass, and the screenshots and
  README.md of each scenario in the spec folders' `shots/`. A build in which a check that had
  to run didn't has failed: install what it needs, or say what is missing.
  Never present skipping checks as an option, and never run checks that
  nothing changed for: no CI job or test task runs them all. CI runs
  `ail owed` instead, which needs no model: it fails when a node isn't built
  from its spec or its checks haven't passed for what it is now (say, after a
  merge brought in a change no build checked). A build with `--since` lists
  what is owed beyond what the change affects (`! owed`): say so, and build
  without `--since` to run it.
- The one scenario that is not performed is one this machine can't perform at
  all: it needs another platform, a system feature, hardware or a service the
  machine lacks. The agent decides that, and says what it needs. It doesn't
  fail the build: the node's other scenarios run, the lock records it as owed
  with the platforms that tried, the build output and the pull request's
  checks list it (⏭️), and a build on a platform not yet tried performs it.
  Something merely hard or slow to set up is never that.
- Keep agents for what only a screen shows. A rule a person states with
  numbers (a threshold, a rounding, a limit) is an `fn` node with examples,
  used by the node that shows it. Time in a scenario moves with ail's own
  steps, `Given the time is 02:46` and `When 1 h passes`, carried out with
  `run.app.clock`'s commands: an agent never waits for it. The harness that
  starts and drives the app (`run.app` and the files its `harness` globs
  name) has a `smoke` check that runs before any agent, and a change to it
  owes that check alone. What agents need to know about the harness goes in
  `run.app.notes`.
- A pull request for a change to an AIL project carries the map of the nodes
  it changes and the build's checks in its description, for what the change
  affects only: build with `--since <base branch>` (`ail_build` with `since`),
  push, then put `ail show map --since <base branch>` (`ail_show` with `map`)
  between its `<!-- ail-map:<project> -->` markers and `ail show checks`
  (`ail_show` with `checks`) between its `<!-- ail-checks:<project> -->`
  markers, or add them at the end, map first, and leave the rest of the
  description alone. Nodes an earlier build of the change checked count too,
  though the change doesn't reach them (a recheck changes only the lock and
  screenshots): the checks list every node whose pass the lock gained since
  the base, so one last `--since` build after several reports them all.
  Paste each exactly as it comes, the map's graph and links
  and the checks' screenshot images included: never shorten or summarize them.
  `ail show pr <number> --since <base branch>` (`ail_show` with `pr`) does
  that in one step where `gh` works.
  You write it (the `pull-request` skill): as soon as the pull request exists,
  even while checks still fail or run, and again after every push; never a
  "pending" line in its place. When the description is too long for the host,
  the checks link each scenario's `README.md` instead of embedding it
  (`ail show checks --links`). No CI job
  writes it; the screenshots are the committed files in each spec folder's
  `shots/`.

## In this repository (the toolchain)

- Use Bun for everything. Run `bun install && bun link` once, then
  `bun test` and `bun run typecheck`. Example projects depend on the linked
  `ail`.
- `bun test` includes checks of `examples/tictactoe` and has a browser
  perform on test pages, which needs `bun install` in that folder first.
- `site/` is the website, and it is an AIL project. Change its pages through
  its spec in `site/ail/` and `ail build`, never by editing `site/src/gen`.
  Its spec browser (a read-only Monaco editor) shows `site/src/gen/spec.ts`,
  which `ail build` writes without a model from both `site/ail/` and
  `examples/tictactoe/ail/`. So after editing the kata's spec, also run
  `ail build` in `site/` (no model calls are needed for that), or the site's
  build fails its check.
- The plugin ships to Claude Code (`.claude-plugin/`, `hooks/hooks.json`),
  Cursor (`.cursor-plugin/`, `hooks/cursor.json`) and GitHub Copilot
  (`.github/plugin/`, `hooks/copilot.json`). They share `skills/`,
  `commands/` and `src/mcp.ts`, so a change to one surface reaches all three.
  `tests/agents.test.ts` runs each agent's hooks.
- If you change the prompts or the context format, compile hashes
  change. Rebuild `examples/tictactoe` and `site` so that `ail build` passes in
  both.
