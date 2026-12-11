# SpecBrowser · showing this website's spec

✅ **Holds.** After the click, the "This website" tab has the picked style (filled background, light text) and "Tic-Tac-Toe demo" does not. The file list starts with "site.ail.md", which is highlighted as picked. The editor shows that file from the top, beginning with "# The AIL website". The size line reads "65 nodes in 65 files, 90 screenshots", which are the website's counts, not the demo's. I could not count the nodes and files myself to confirm the numbers.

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

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Browse the specs”">

2. before: click “This website”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “This website”">

**The screen it ended on**

<img src="final.png" width="480" alt="showing this website's spec: the final screen">
