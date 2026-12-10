# SpecBrowser · showing this website's spec

✅ **Holds.** After picking "This website", that tab is shown as picked (highlighted background) and the demo tab is not. The first file "site.ail.md" is highlighted at the top of the file list, and the editor shows its source starting "# The AIL website". The size line in the title bar now reads "64 nodes in 64 files, 90 screenshots", which is the website's node and file count.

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

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Browse the specs”">

2. before: click “This website”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “This website”">

3. before: scroll to “This website”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “This website”">

**The screen it ended on**

<img src="final.png" width="480" alt="showing this website's spec: the final screen">
