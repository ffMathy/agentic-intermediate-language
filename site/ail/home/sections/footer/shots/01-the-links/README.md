# Footer · the links

✅ **Holds.** I clicked each footer link from the running page. "Shapeshifter" opened github.com/ffMathy/Shapeshifter and "Valafind" opened github.com/ffMathy/valafind. "GitHub" opened the agentic-intermediate-language repository. "Design proposal" opened docs/proposal.md, "Language definition" docs/language.md, "Claude Code guide" docs/claude-code.md, "Cursor guide" docs/cursor.md and "Copilot guide" docs/copilot.md. "This site's spec" opened tree/main/site, the site folder now shown with its ail/ spec folder.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the links
Given the page is open
Then "Shapeshifter" leads to the Shapeshifter repository and "Valafind" to the Valafind repository
And "GitHub" leads to the repository, "Design proposal" to the design document, "Language definition" to the definition of AIL, "Claude Code guide" to the Claude Code guide, "Cursor guide" to the Cursor guide, "Copilot guide" to the GitHub Copilot guide and "This site's spec" to the site's spec folder
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (26)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “This site's spec”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “This site's spec”">

2. before: click “Shapeshifter”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Shapeshifter”">

3. before: go to http://localhost:4175/<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to http://localhost:4175/">

4. before: scroll to “Valafind”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Valafind”">

5. before: click “Valafind”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “Valafind”">

6. before: go to /<br>
   <img src="step-06.png" width="320" alt="step 6: before: go to /">

7. before: scroll to “This site's spec”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “This site's spec”">

8. before: click “Design proposal”<br>
   <img src="step-08.png" width="320" alt="step 8: before: click “Design proposal”">

9. before: go to /<br>
   <img src="step-09.png" width="320" alt="step 9: before: go to /">

10. before: scroll to “This site's spec”<br>
   <img src="step-10.png" width="320" alt="step 10: before: scroll to “This site's spec”">

11. before: click “GitHub”<br>
   <img src="step-11.png" width="320" alt="step 11: before: click “GitHub”">

12. before: go to http://localhost:4175/<br>
   <img src="step-12.png" width="320" alt="step 12: before: go to http://localhost:4175/">

13. before: scroll to “This site's spec”<br>
   <img src="step-13.png" width="320" alt="step 13: before: scroll to “This site's spec”">

14. before: click “Language definition”<br>
   <img src="step-14.png" width="320" alt="step 14: before: click “Language definition”">

15. before: go to http://localhost:4175/<br>
   <img src="step-15.png" width="320" alt="step 15: before: go to http://localhost:4175/">

16. before: scroll to “This site's spec”<br>
   <img src="step-16.png" width="320" alt="step 16: before: scroll to “This site's spec”">

17. before: click “Claude Code guide”<br>
   <img src="step-17.png" width="320" alt="step 17: before: click “Claude Code guide”">

18. before: go to http://localhost:4175/<br>
   <img src="step-18.png" width="320" alt="step 18: before: go to http://localhost:4175/">

19. before: scroll to “This site's spec”<br>
   <img src="step-19.png" width="320" alt="step 19: before: scroll to “This site's spec”">

20. before: click “Cursor guide”<br>
   <img src="step-20.png" width="320" alt="step 20: before: click “Cursor guide”">

21. before: go to http://localhost:4175/<br>
   <img src="step-21.png" width="320" alt="step 21: before: go to http://localhost:4175/">

22. before: scroll to “This site's spec”<br>
   <img src="step-22.png" width="320" alt="step 22: before: scroll to “This site's spec”">

23. before: click “Copilot guide”<br>
   <img src="step-23.png" width="320" alt="step 23: before: click “Copilot guide”">

24. before: go to http://localhost:4175/<br>
   <img src="step-24.png" width="320" alt="step 24: before: go to http://localhost:4175/">

25. before: scroll to “This site's spec”<br>
   <img src="step-25.png" width="320" alt="step 25: before: scroll to “This site's spec”">

26. before: click “This site's spec”<br>
   <img src="step-26.png" width="320" alt="step 26: before: click “This site's spec”">

**The screen it ended on**

<img src="final.png" width="480" alt="the links: the final screen">
