# CodeBlock · a long line wraps under itself

✅ **Holds.** The region "Spec excerpt" shows the whole line over four rows: "because an instant" / "answer feels like" / "the player's own" / "move did nothing". No word is cut off and nothing runs past the panel's right edge, so there is no sideways scroll. The first row's "because" starts at x≈44, 4ch from the text edge (x≈16 plus 4×7px). The wrapped rows start at x≈72, 8ch from the left edge and 4ch further in than "because".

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

<img src="final.png" width="512" alt="a long line wraps under itself: the final screen">
