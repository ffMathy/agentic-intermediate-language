# Sample pull request

```ail
node SamplePullRequest : view   level: 2-experience
  why   Make the claim concrete: one pull request, where the spec and what each touched scenario's README says are open, and everything the build wrote is folded away.   <- ReviewSection
  what
    a pull request for one spec change to the demo, in the shape GitHub shows it: a title, a summary of the files, then the files
    the files to review are open: the spec file's diff (PullRequestDiff), then the README.md of each of the two scenarios the change touched (ScenarioReadme), rendered with every step the agent took and the screen before it
    the files ail build wrote are listed after them, collapsed: the code, the lock, the screenshots index and the screenshots themselves; only their paths and that they are generated show, never their contents
    a scenario that is missing from the spec module is left out
    Scenario: the parts to review are open
      Given the section is shown
      Then the region named "Sample pull request" contains "examples/tictactoe/ail/app/demo/demo.ail.md"
      And it contains "+    Scenario: watch again"
      And it has the regions named "examples/tictactoe/ail/app/demo/shots/03-perfect-play-ends-in-a-draw/README.md" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md", in that order
      And the second has the heading "WatchADemo · watch again", shows "Holds.", and shows the image named "step 1: before: click “Watch”" before the one named "watch again: the final screen"
    Scenario: what the build wrote is collapsed
      Given the section is shown
      Then the region named "Sample pull request" contains "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx", "examples/tictactoe/ail.lock.json", "examples/tictactoe/ail/app/demo/shots/shots.json" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/step-01.png"
      And none of their contents is shown
  look
    window     a div with role region named by pr.label: background color.surface, a 1px solid color.border border, radius.lg, overflow hidden, box-shadow 0 12px 32px rgba(42, 26, 14, 0.10)
    layout     stack(v, gap: 0, align: stretch) [ header, summary, files ]
    header     a div: pad space.4 clamp(16px, 4vw, 24px), a 1px solid color.border bottom border; holding [ title, meta ]
    title      an h3: margin 0, font.lead, weight 700, color.text
    meta       a p: margin space.1 0 0 0, font.small, color.text.muted; the open badge first: a span, display inline-block, pad 2px space.2, radius.pill, background color.pass, color color.on.accent, font.tiny, weight 700, margin-right space.2
    summary    a div: display flex, flex-wrap wrap, gap space.2, pad space.3 clamp(16px, 4vw, 24px), background color.surface.raised, a 1px solid color.border bottom border; holding [ toread, folded ]
    toread     a span: pad space.1 space.3, radius.pill, font.small, weight 700, background color.accent, color color.on.accent
    folded     a span: pad space.1 space.3, radius.pill, font.small, weight 600, background color.surface, color color.text.muted, a 1px solid color.border border
    files      stack(v, gap: space.3, align: stretch, pad: space.3) [ PullRequestDiff, readmes, generated ]
    readmes    stack(v, gap: space.3, align: stretch) [ ScenarioReadme, ScenarioReadme ]
    generated  stack(v, gap: 0, align: stretch) [ row… ] inside a div with a 1px solid color.border border, radius.md, overflow hidden
    row        a div: display flex, flex-wrap wrap, align-items center, gap space.2, pad space.2 space.3, background color.surface.raised, font.tiny; rows after the first have a 1px solid color.border top border; the path in font.mono, color color.text.muted, overflow-wrap anywhere, flex 1 1 220px; then pr.generated in color.text.muted; then pr.load: color color.accent, weight 600, underline
    more       a row like the others whose only text is pr.more, in color.text.muted
  copy
    pr.label        "Sample pull request"
    pr.title        "Let viewers watch the demo again"
    pr.open         "Open"
    pr.meta         "wants to merge 1 commit into main · examples/tictactoe"
    pr.toread       "To review: 1 spec file, 2 scenario READMEs"
    pr.folded       "Collapsed: what ail build wrote, screenshots included"
    pr.shots.root   "examples/tictactoe/ail/"
    pr.gen.1        "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx"
    pr.gen.2        "examples/tictactoe/ail.lock.json"
    pr.gen.3        "examples/tictactoe/ail/app/demo/shots/shots.json"
    pr.more         "and {count} more screenshots"
    pr.generated    "Generated files are not rendered by default."
    pr.load         "Load diff"
  binds
    header     the h3 shows pr.title; the meta p shows the badge pr.open, then pr.meta
    data       specProjects from the spec module: of the project with key "tictactoe", the shots of node "WatchADemo" whose test is "perfect play ends in a draw", then the one whose test is "watch again"; a missing one is left out
    readmes    one ScenarioReadme per shot, with path pr.shots.root followed by the shot's doc, node, test, ok and why the shot's, steps the shot's steps (caption and src of each), src the shot's src
    generated  one row per path pr.gen.1 to pr.gen.3, in order; then one row per screenshot of the second shot (pr.shots.root followed by each step's path, then the shot's own path); then the more row, with {count} the number of the first shot's screenshots (its steps and its own); "Load diff" is plain text, not a link or button: the sample has no diff to load
  uses     Stack, PullRequestDiff, ScenarioReadme
  children PullRequestDiff, ScenarioReadme
```
