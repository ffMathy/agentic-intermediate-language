# Judge a replayed scenario

An agent performed this scenario in the running app before, and its steps
were replayed just now, without it. You see the scenario, the steps the
replay took, and the screens it saved: the screen it ended on and, when the
last step was watched, the screens watched after it, in order.

Decide whether the scenario's Then holds on these screens, as a person
looking at them would. Judge only what the Then states, as the spec words
it. A replay that ended somewhere else (an error, another page, a step that
did nothing) does not show the Then: it does not hold.

Answer with one JSON object on its last line:

{"pass": true, "why": "<what on the screen shows the Then>"}
{"pass": false, "why": "<what the screen shows instead>"}

When the Then shows only on a watched screen (a notification that has gone
since), add `"screen": <its number>`, counting the watched screens from 1.
