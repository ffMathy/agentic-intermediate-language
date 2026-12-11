# Scenario README

One scenario's README.md in the sample pull request, as GitHub renders a
markdown file: the verdict, then the screen before each step the agent took,
then the screen it ended on. It is what `ail build` writes beside the spec for
every scenario an agent performs, and what a reviewer reads instead of a test.

```ail
node ScenarioReadme : view   level: 2-experience
  why   A reviewer checks a scenario by reading what the agent did and seeing every screen of it, so the sample shows each scenario's README with its steps, not only the screen it ended on.   <- SamplePullRequest
  what
    a file of the pull request: its path and a tag saying it is a README, then the README rendered
    the rendered README has the scenario's node and name as its heading, the verdict with why it was reached, the steps numbered in order, each with its caption and the screen before it, then the screen it ended on
    Scenario: a README with its steps
      Given the path "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md", the node "WatchADemo", the test "watch again", a verdict that holds because "The board is empty again.", the steps "before: click “Watch”" and "👁 watched, 0.2 s after click “Watch again”" with image sources, and a final image source
      Then the region named "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md" has the heading "WatchADemo · watch again"
      And it shows "Holds." and "The board is empty again."
      And it shows the images named "step 1: before: click “Watch”", "step 2: 👁 watched, 0.2 s after click “Watch again”" and "watch again: the final screen", in that order
    Scenario: a verdict that does not hold
      Given the same README, but with a verdict that does not hold
      Then it shows "Does not hold." and not "Holds."
  look
    file      a section with role region named by the path: a 1px solid color.border border, radius.md, overflow hidden, background color.surface, min-width 0; holding [ filebar, body ]
    filebar   a div: display flex, flex-wrap wrap, align-items center, gap space.2, pad space.2 space.3, background color.surface.raised, a 1px solid color.border bottom border; the path in font.mono at font.tiny, color.text, overflow-wrap anywhere, flex 1 1 200px; then the tag
    tag       a span: pad 2px space.2, radius.pill, font.micro, weight 700, letter-spacing 0.04em, background color.step.check, color color.on.accent
    body      a div: pad space.3 clamp(12px, 3vw, 20px) space.4, display flex, flex-direction column, gap space.3, font.small, line-height 1.6, color.text
    heading   an h4: margin 0, pad-bottom space.2, a 1px solid color.border bottom border, font.lead, weight 700, color.text
    verdict   a p: margin 0; the mark and its words in weight 700, color.pass when it holds and color color.player.o when it doesn't; then one space and the why
    label     a p: margin 0, weight 700
    steps     an ol styled directly: list-style none, margin 0, pad 0, display grid, grid-template-columns repeat(auto-fill, minmax(min(150px, 100%), 1fr)), gap space.3
    step      an li styled directly: display flex, flex-direction column, gap space.1, min-width 0, font.tiny, color.text.muted; holding [ caption, thumb ]
    caption   a span: overflow-wrap anywhere; the step's number, a period and one space, then its caption
    thumb     an img: display block, width 100%, height auto, box-sizing border-box, background color.surface, a 1px solid color.border border, radius.sm
    final     an img: display block, width 100%, max-width 320px, height auto, box-sizing border-box, background color.surface, a 1px solid color.border border, radius.md
  copy
    readme.tag       "README"
    readme.heading   "{node} · {test}"
    readme.holds     "✅ Holds."
    readme.fails     "❌ Does not hold."
    readme.steps     "Steps ({count})"
    readme.final     "The screen it ended on"
    readme.step.alt  "step {n}: {caption}"
    readme.final.alt "{test}: the final screen"
  binds
    props     path: text, node: text, test: text, ok: boolean, why: text, steps: list of { caption: text, src: text }, src: text
    region    named by the path
    heading   readme.heading with {node} and {test} filled in
    verdict   readme.holds when ok, else readme.fails; then the why
    steps     readme.steps with {count} the number of steps, then one li per step, numbered from 1; with no steps, neither the label nor the list is shown
    thumb     src the step's src; alt from readme.step.alt with {n} the step's number and {caption} its caption
    final     readme.final as a label, then the img: src the given src; alt from readme.final.alt with {test} filled in
```
