The bus page of a small town lists three routes. **Write `script.js`** so that the button of a route opens and closes the stops of that route.

Each route is a card with the class `.route`. In it there is a button `.toggle` and a list `.stops`, with one `li` for each stop. An element with the attribute `hidden` is not shown.

**When the page opens**, routes 12 and 41 are closed and route 27 is **open**. The HTML is already right for that.

**A click on the button of a closed route**

- The list is no longer `hidden`.
- The button has `aria-expanded="true"` and says `Hide stops`.

**A click on the button of an open route**

- The list is `hidden` again.
- The button has `aria-expanded="false"` and says how many stops there are: `Show 6 stops`, with the number of `li` in that list.

Each route works alone. A click changes nothing in the other cards, so two or all three may be open at once.

**Example.** Route 12 has 6 stops. Its button says `Show 6 stops`. A click shows them, and the button says `Hide stops`. Route 27 starts open with 4 stops, so its first click closes it, and its button says `Show 4 stops`.
