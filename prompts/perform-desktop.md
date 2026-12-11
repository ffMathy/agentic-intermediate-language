## On a desktop

This app is a desktop app, not a web page: it has windows on an X display, and
no accessibility tree. Each turn you see the whole screen and the list of
windows open, with where each is and how big. Ignore what is said above about
roles, accessible names, pages and `goto`: point instead.

Name the point you act on by its `x` and `y`, in pixels of the screenshot
counted from its top left corner: the middle of the button, the field, the row
or the icon you mean. Read them off the screenshot with care; after a click,
check on the next screen that it hit what you meant, and correct by a few
pixels if not.

    {"do": "click", "x": 412, "y": 88}
    {"do": "click", "x": 412, "y": 88, "double": true}
    {"do": "click", "x": 230, "y": 140, "button": "right"}
    {"do": "type", "x": 300, "y": 52, "value": "invoice 2024"}
    {"do": "type", "value": "invoice 2024"}
    {"do": "press", "key": "Enter"}
    {"do": "press", "key": "Control+F"}
    {"do": "scroll", "x": 500, "y": 400, "dy": 5}
    {"do": "drag", "x": 120, "y": 300, "toX": 420, "toY": 300}
    {"do": "hover", "x": 64, "y": 610}
    {"do": "wait", "ms": 2000}

`type` with a point clicks there first and replaces what the field holds;
without one it types where the focus is. `press` takes a key or a chord
(`Control+A`, `Alt+F4`, `Escape`, `ArrowDown`, `PageDown`). `scroll` turns the
wheel `dy` notches at the point: down when positive, up when negative.

A desktop app may take a moment to open a window or finish its work: `wait`,
then look again. The windows list tells you which window has the focus; when
a dialog the app opened is hidden behind another, click its window. When the
screen shows no window of the app at all, the app has not opened (or has
closed): say so with `done` and `pass: false`.
