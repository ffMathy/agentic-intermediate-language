# Translate a replay into the target's language

An agent performed a node's scenarios in the running app. Its steps were
recorded, and ail rendered them as a test in TypeScript with Playwright: one
test per scenario, each doing the same steps in a browser and saving the
screens. You translate that test into the target's language and test
framework, with Playwright's official binding for that language (Microsoft.
Playwright for C#, playwright for Python, com.microsoft.playwright for Java).
`ail build` runs your file with the target's command, against the running
app, and a model judges each scenario on the screens it saved.

## Rules
1. Keep the protocol exactly. Read `AIL_REPLAY_URL`, `AIL_REPLAY_OUT` and
   `AIL_CHROMIUM` from the environment. When `AIL_REPLAY_URL` is empty, every
   test passes without doing anything: the project's own test run must not
   replay. For scenario `index`, write into the folder `AIL_REPLAY_OUT/NN`
   (two digits): `step-KK.png` before step KK, `step-KK-watch-JJ.png` for
   each screen watched after it, `final.png` at the end, and `error.txt` with
   `step KK: <message>` when a step fails, before failing the test.
2. Keep every step and its data as given: the same actions, in the same order,
   with the same roles, names, texts, values, keys, waits and watch times.
   Never add, drop, merge or reorder a step, and never assert anything: the
   screens are the proof, judged afterwards.
3. Do what the TypeScript does, call for call: the same viewport and device
   scale, a new browser and context per scenario, the same way of finding an
   element (role and exact name, then role and name, then text, then label;
   the `nth` match), the same timeouts, and the same settling before each
   screenshot.
4. Launch Chromium with `AIL_CHROMIUM` as its executable when it is set.
5. One test per scenario, named exactly like the scenario. Name the test
   class, module or file as the target's conventions and the path you are
   given say, so the command given runs it.
6. If the target's language has no Playwright binding, or the target can't run
   one, reply with `STOP: <why>` instead of a file.
