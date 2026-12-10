# ReadersTree · the stakeholder's level

✅ **Holds.** The page shows an image named "The Tic-Tac-Toe spec tree, with the level written for the stakeholder highlighted". In the wide tree only "TicTacToe" is filled in solid green with bold light text. The other twelve nodes are pale with dashed borders and muted text. Below it is the paragraph "Simplified: the six parts inside BoardKit and UiKit are not drawn."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the stakeholder's level
Given the reader "stakeholder"
Then an image named "The Tic-Tac-Toe spec tree, with the level written for the stakeholder highlighted" is shown
And only the node "TicTacToe" is drawn highlighted in the wide tree
And the text "Simplified: the six parts inside BoardKit and UiKit are not drawn." is shown
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the stakeholder's level: the final screen">
