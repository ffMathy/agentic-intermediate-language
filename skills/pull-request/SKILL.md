---
name: pull-request
description: Put the AIL map and every check, with its screenshots, in a pull request's description. Use whenever you open a pull request that changes an AIL project (a folder with ail.config.json), push commits to one, or are asked why a pull request shows no screenshots. No CI job writes it; the agent writes the description itself.
---
# Screenshots in the pull request

A reviewer of an AIL change reads the spec and looks at the proof: the screen
every check ended on. That proof goes in the pull request's description, and
**you** put it there. Nothing else will: no CI job or bot writes it. The screenshots are files the build writes beside the spec (each
spec folder's `shots/`), so once they are committed and pushed, the
description links them at the pushed commit and GitHub shows them.

## When

- Right after you open the pull request, in the same turn. Never open one and
  leave its sections empty to "fill in later". A line saying the checks are
  "pending" or "will follow" in place of a section is an empty section.
- After every later push to it, so the sections show the pushed head.
- Also while checks still fail or are still running: put in what the build
  has. A ❌ with its screen and its failure is something to review; an empty
  section is not. Update it again when the build passes. A pull request can
  be merged at any moment, and then whatever its description holds is what
  is left.

## How, for each AIL project the pull request changes

1. Build with `ail_build` and `since` set to the branch the pull request
   merges into (e.g. `origin/main`): `ail build --since origin/main` in a
   terminal. It runs only the checks of the nodes the change affects (changed
   in the spec, in their code or checks, or in a target setting, token or term
   they use; the nodes that use a changed contract; and every node whose
   agent performs its scenarios in an app a change reaches). A change no one node owns (the config,
   the package manifest, code no node's `sources` names) runs everything; the
   project's documentation (README, licence, changelog) runs nothing. A build
   can take long: if the tool returns before it ends, the build goes on, and
   `ail_show` with `checks` shows the last build's results meanwhile.
2. Commit what it wrote, `ail.lock.json` and every spec folder's `shots/`
   included, and push. Images that are not pushed do not show.

   Where `gh` works, steps 3 to 8 are one: call `ail_show` with target `pr`,
   `pr` set to the pull request's number and the same `since` (`ail show pr
   <number> --since origin/main`). It writes the map and the checks between
   their markers, takes the shortest form of the checks when the description
   would be too long, reads it back, and refuses while something is off (not
   pushed, screenshots not committed): fix that and call it again. Otherwise:
3. Call `ail_show` with `map` and the same `since` (`ail show map --since
   origin/main`). It returns the map: a callout for each contract change and
   every node it reaches, a Mermaid graph of the changed nodes with their
   ancestors, what they use and what uses them, and a table with one row per
   changed node, each linked to its file at the pushed commit.
4. Call `ail_show` with `checks` (`ail show checks`). It returns one
   collapsible block per check with screens or a failure and, inside it, a
   collapsible block per scenario, ✅ or ❌: that scenario's `README.md` from
   its folder in `shots/` (the scenario, the verdict, the test data the agent
   made, each step it took in the app with its screen, and the screen it
   ended on), its images linked at the pushed commit. Then one line for the
   checks that passed without screens. When that would make the description
   too long for GitHub, it shrinks by itself: first each scenario lists its
   steps without their screens and links its `README.md` for them, then each
   scenario is one line linking its `README.md`, which holds the whole proof
   (its steps, screens and why it failed), with nothing embedded and every
   check kept. Paste it as it comes either way.
5. Lines either returns that start with `!` say something is off (the commit
   is not pushed, the screenshots are not committed). Fix that and call it
   again. Never put those lines in the description.
6. Write the description. Replace the block between
   `<!-- ail-map:<project> -->` and `<!-- /ail-map:<project> -->` with the
   map, and the block between `<!-- ail-checks:<project> -->` and
   `<!-- /ail-checks:<project> -->` with the checks, each exactly as
   returned. Where a block is missing, add it at the end, map first. Read the
   description as it is now, change only those blocks, and write it back
   whole: with your host's tool for pull requests, or with
   `gh api -X PATCH repos/<owner>/<repo>/pulls/<number> -F body=@<file>`.
7. If the host refuses the description (too long, or more links or images
   than it takes in one field), call `ail_show` with `checks` and `links: true`
   (`ail show checks --links`): the shortest form at once, each scenario one
   line linking its `README.md`. Refused even so, put the map in a comment of
   its own on the pull request (updated with the description), keep the checks
   in the description, and say there where the map is. Never write a
   placeholder instead.
8. Read the description back and check that every `<img>` tag of the checks
   is there, and that every scenario of the checks is listed (each `README.md`
   link opens: it is linked at the commit that holds it).
9. Scenarios the checks list as not performed (⏭️, with what each needs: a
   platform, a system feature, hardware) are owed, not failed: no machine that
   built them could perform them. Say so when you report the pull request,
   and that a build on such a machine performs and commits them.

Copy both sections whole: every line, the map's graph and links, and every
`<img>` tag, each scenario's steps and test data included. Never shorten, summarize, redraw or rewrite them, and never
replace the images with a count: the screens are the proof a reviewer looks
at. Leave the rest of the description as it is, the other projects' sections
included.
