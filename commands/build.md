---
description: Build the AIL spec, then check what changed (no API key needed)
argument-hint: "[Node ...]"
---
Call `ail_build` with `nodes` set to the node names in "$ARGUMENTS" (none
means every node that changed). It can take minutes. Then report, briefly:
- which nodes were compiled, and which failed and why
- any `STOP:` question: the spec must answer it. Propose the spec change, and
  never answer it in code
- the result of the check, and for each node an agent verified, whether its
  scenarios held (a failed one says what the agent saw)

If this work is for a pull request, or will be (one is open for the branch,
or you are about to open one), follow the `pull-request` skill: build with
`since` set to the branch it merges into, so the checks of what the change
affects are reported (those already passed for what they are now are not run
again), then commit, push, and put `ail_show map` (with the same `since`) and
`ail_show checks` in the description, exactly as they return them, the map's
graph and links and the screenshot images included. Do it as soon as the pull
request exists, and again after every push; no CI job does it for you.

If the result suggests `.gitattributes` lines (it does on a project's first
build), ask the user whether to add them. They mark the generated code, the
lock file and everything in each spec folder's `shots/` as generated, except
each scenario's `README.md`: all stay committed, but GitHub collapses them in
pull request diffs, so reviewers read the spec and the scenarios' READMEs. If
the user agrees, add the lines to the `.gitattributes` at the repository's root.

A node's checks run only when something they test changed since they last
passed; the lock records each pass, so commit it. A build passes only when
every check that had to run ran and passed. Checks that could not run are a
failed build, never a warning to weigh against how long the checks take or what
they need (a model, a display, a device). Never report such a build as passing,
and never propose skipping them; never run checks nothing changed for either.
A `! owed` line lists nodes outside what this change affects whose checks are
owed (never passed, or changed since): tell the user, and run `ail build`
without `--since` to check them.
The exception is a scenario the agent found this machine can't perform at all
(`· elsewhere` in the output: it needs another platform, a system feature,
hardware or a service): it doesn't fail the build, but say which scenarios
are owed and what each needs, and that a build on such a machine performs them.

When `ail.config.json` has no `run.app`, the build has a model work out how to
start the app from the project, and saves what starts it. If the result says
it could not, find out how the app this project builds is started, along with what it
depends on (a backend, a database). Look at the target, its package scripts
and its build files. Then record it in `ail.config.json` under `run.app`:
`start`, `cwd`, `ready`, `env`, its `services`, and a `seed` for the baseline
data every scenario needs, created through the app's own API, never directly
in its database, as `/ail:adopt` describes, and, for a web app, the URL the
agent opens it at (`ready`, or `url`); an app with no URL is a desktop app,
performed on an X display (`display`, or one ail starts). Data for a single scenario comes from its Given, and the
agent creates it through the app. What the harness around the app gives an
agent beyond its screens (a panel that sets data up, a clock) goes in `notes`,
which every agent reads; `clock` (`set` and `pass` commands) lets ail set the
time and let time pass for a scenario's `Given the time is …` and `When 1 h
passes`; `harness` names the files that start and drive the app, and `smoke`
a command that checks them without a model, run before any agent starts. A
`✗ harness` line means that check failed: fix the harness before anything
else. A `! harness` line means the harness changed since its check passed:
`ail build` runs it, with no model. If it can't run locally yet, make it possible. Then
build again. For an adopted app that ail
hasn't rebuilt yet, `run.app` is the same as `run.legacy` (`ail_adopt` records
it). Parts (nodes that take props) are performed in the app, or on the parts
site when the target has `path.stage` and `path.parts`: if then there is no
`run.parts` and a model can't work it out, record how to serve the parts
site's entry (which the build writes) at every path, the same way. If starting it needs something this machine lacks, such as a simulator or
a device, install it if you can; otherwise the build has failed, and say
exactly what is missing.
