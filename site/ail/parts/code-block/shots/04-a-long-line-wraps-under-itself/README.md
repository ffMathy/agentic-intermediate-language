# CodeBlock · a long line wraps under itself

✅ **Holds.** The region "Spec excerpt" shows the whole line wrapped into four rows: "because an instant" / "answer feels like" / "the player's own" / "move did nothing". No word is cut off and nothing extends past the panel's right edge, so it does not scroll sideways. At about 7px per character, "because" starts at x=44, which is 4ch from the 16px text edge, and every wrapped row starts at x=72, which is 8ch from that edge and 4 characters further in than "because".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a long line wraps under itself
Given the line "    because an instant answer feels like the player's own move did nothing" shown 30 characters wide
Then the region does not scroll sideways and no text is hidden
And the wrapped part starts 8 characters from the left edge, 4 further in than the word "because"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a long line wraps under itself: the final screen">
