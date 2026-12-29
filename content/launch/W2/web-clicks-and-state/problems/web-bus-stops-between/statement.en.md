**Write `script.js`** so that the button of a bus route opens and closes its stops.

Each route is a card `.route` with a button `.toggle` and a list `.stops`, one `li` per stop. An element with the attribute `hidden` is not shown.

**At the start** routes 12 and 41 are closed and route 27 is **open**. The HTML is already right.

**Click on a closed route's button**

- The list is no longer `hidden`.
- The button has `aria-expanded="true"` and says `Hide stops`.

**Click on an open route's button**

- The list is `hidden` again.
- The button has `aria-expanded="false"` and says how many stops there are: `Show 6 stops`, with the number of `li` in that list.

Each route works alone, so two or all three may be open at once.

**Example.** Route 12 has 6 stops. Its button says `Show 6 stops`; a click shows them and it says `Hide stops`. Route 27 starts open with 4 stops, so its first click closes it, and its button says `Show 4 stops`.
