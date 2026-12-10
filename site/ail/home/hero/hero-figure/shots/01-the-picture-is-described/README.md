# HeroFigure · the picture is described

✅ **Holds.** The accessibility tree shows img "One sentence sinks through four levels of spec and comes out as code and a game board", whose text contains "Tic-Tac-Toe.", "The computer never loses.", "Product", "Experience", "System" and "Specialist"; the picture is visible to the right of the hero heading.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture is described
Given the page is open
Then an image named "One sentence sinks through four levels of spec and comes out as code and a game board" is shown
And it contains the texts "Tic-Tac-Toe.", "The computer never loses.", "Product", "Experience", "System" and "Specialist"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the picture is described: the final screen">
