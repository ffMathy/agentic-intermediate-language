# Footer · the links

✅ **Holds.** Each footer link was followed from the running page. "Shapeshifter" opened github.com/ffMathy/Shapeshifter and "Valafind" opened github.com/ffMathy/valafind. "GitHub" opened github.com/ffMathy/agentic-intermediate-language. "Design proposal" opened blob/main/docs/proposal.md and "Language definition" opened blob/main/docs/language.md. "Claude Code guide" opened blob/main/docs/claude-code.md, "Cursor guide" opened blob/main/docs/cursor.md and "Copilot guide" opened blob/main/docs/copilot.md. "This site's spec" opened tree/main/site, which is shown now as the 'site' folder with ail/, checks/ and src/gen. These are the destinations the spec names.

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

**Steps** (25)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Design proposal”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Design proposal”">

2. before: click “Shapeshifter”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Shapeshifter”">

3. before: go to http://localhost:4175/<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to http://localhost:4175/">

4. before: click “Valafind”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Valafind”">

5. before: go to http://localhost:4175/<br>
   <img src="step-05.png" width="320" alt="step 5: before: go to http://localhost:4175/">

6. before: scroll to “Design proposal”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Design proposal”">

7. before: click “GitHub”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “GitHub”">

8. before: go to /<br>
   <img src="step-08.png" width="320" alt="step 8: before: go to /">

9. before: scroll to “Design proposal”<br>
   <img src="step-09.png" width="320" alt="step 9: before: scroll to “Design proposal”">

10. before: click “Design proposal”<br>
   <img src="step-10.png" width="320" alt="step 10: before: click “Design proposal”">

11. before: go to /<br>
   <img src="step-11.png" width="320" alt="step 11: before: go to /">

12. before: scroll to “Language definition”<br>
   <img src="step-12.png" width="320" alt="step 12: before: scroll to “Language definition”">

13. before: click “Language definition”<br>
   <img src="step-13.png" width="320" alt="step 13: before: click “Language definition”">

14. before: go to /<br>
   <img src="step-14.png" width="320" alt="step 14: before: go to /">

15. before: scroll to “Claude Code guide”<br>
   <img src="step-15.png" width="320" alt="step 15: before: scroll to “Claude Code guide”">

16. before: click “Claude Code guide”<br>
   <img src="step-16.png" width="320" alt="step 16: before: click “Claude Code guide”">

17. before: go to http://localhost:4175/<br>
   <img src="step-17.png" width="320" alt="step 17: before: go to http://localhost:4175/">

18. before: scroll to “Cursor guide”<br>
   <img src="step-18.png" width="320" alt="step 18: before: scroll to “Cursor guide”">

19. before: click “Cursor guide”<br>
   <img src="step-19.png" width="320" alt="step 19: before: click “Cursor guide”">

20. before: go to http://localhost:4175/<br>
   <img src="step-20.png" width="320" alt="step 20: before: go to http://localhost:4175/">

21. before: scroll to “Copilot guide”<br>
   <img src="step-21.png" width="320" alt="step 21: before: scroll to “Copilot guide”">

22. before: click “Copilot guide”<br>
   <img src="step-22.png" width="320" alt="step 22: before: click “Copilot guide”">

23. before: go to http://localhost:4175/<br>
   <img src="step-23.png" width="320" alt="step 23: before: go to http://localhost:4175/">

24. before: scroll to “This site's spec”<br>
   <img src="step-24.png" width="320" alt="step 24: before: scroll to “This site's spec”">

25. before: click “This site's spec”<br>
   <img src="step-25.png" width="320" alt="step 25: before: click “This site's spec”">

**The screen it ended on**

<img src="final.png" width="480" alt="the links: the final screen">
