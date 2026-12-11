# SpecBrowser · showing this website's spec

✅ **Holds.** After picking "This website", its project button has the picked background and "Tic-Tac-Toe demo" does not. The file list now starts with "site.ail.md", which is highlighted as picked, and the editor shows "# The AIL website". The size line reads "65 nodes in 65 files, 92 screenshots", which gives the website's number of nodes and of files. I could not check that 65 and 65 are the right counts: the app is the only source of those numbers.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: showing this website's spec
Given the page is open
When the visitor picks the project "This website"
Then that project is shown as picked and its first file is picked
And the size line reads the website's number of nodes and of files
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Browse the specs”">

3. after: click “This website”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “This website”">

4. after: scroll to “Browse the specs”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “Browse the specs”">

**The screen it ended on**, after: click “This website”

<img src="final.png" width="512" alt="showing this website's spec: the final screen">
