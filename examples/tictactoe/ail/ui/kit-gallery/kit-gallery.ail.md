# Kit gallery

A page that shows the parts of the UI kit on their own, in the states their
scenarios name, so an agent can try each one in the running app, the way a
person would, rather than through test code. Nothing in the game links to it.

```ail
node KitGallery : flow   level: 2-experience
  why   Each part of the kit can be seen and tried on its own, in the states its scenarios name, so what it does is shown on a screen.   <- UiKit
  what
    opened at the page's address with "#kit" at the end; the game is not shown there
    a section for Stack: a Stack (column, gap space.2) of three body texts "a", "b" and "c", in that order
    a section for Segmented: options "Friend" and "Computer" named "Opponent", "Friend" always picked; below it, every value it has asked for, in order
    Scenario: the parts are shown
      Given the gallery is open
      Then it shows a section named "Stack" and one named "Segmented"
    Scenario: what Segmented asks for is listed
      Given the gallery is open
      When "Computer" is picked in the Segmented section
      Then the list below it reads "computer"
  look
    layout     stack(v, gap: space.6, align: stretch, pad: space.6) [ title, stackSection, segmentedSection ]
    width      at most 360px, centered horizontally on the page
    title      an <h1> with no margin, holding a Text in the mark style
    section    stack(v, gap: space.2, align: stretch) [ heading, part ], each a <section> named by its heading (aria-labelledby)
    heading    an <h2> with no margin, holding a Text in the status style
    asked      Text, body style, color.text.muted
  copy
    title             "UI kit"
    stack.heading     "Stack"
    segmented.heading "Segmented"
    segmented.label   "Opponent"
    friend            "Friend"
    computer          "Computer"
    asked             "Asked for: {values}", the values joined with ", "; "Asked for: nothing yet" while there are none
  binds
    state       asked: list of Opponent, starting empty
    Segmented   value = "friend" always, onChange(v) = append v to asked
  uses      Stack, Text, Segmented, GameState
```
