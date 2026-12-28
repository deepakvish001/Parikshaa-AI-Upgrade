A bus page shows where each route starts and where it ends. The stops between are there too, but they are hidden, and the buttons do nothing yet. **Write `script.js`** so that each button opens the stops of its own route. The HTML and the CSS are fixed.

Each `.more` button has an `aria-controls` with the id of its list: `between-12` or `between-7a`. A list has the `hidden` attribute while it is closed.

**When the page opens**

- Both lists are closed.
- Each button says how many stops wait behind it: `Show 6 stops between`. The script counts the `<li>` of the list. Do not type the numbers 6 and 4 into `script.js`: stops change, and the text must stay true.

**A click on a button**

| The list was | The list | The button's text | `aria-expanded` |
|---|---|---|---|
| closed | opens | `Hide stops` | `"true"` |
| open | closes | `Show 6 stops between` again | `"false"` |

- `aria-expanded` stands on the button. It tells a blind passenger if the list is open.
- The two routes do not know of each other. Opening one leaves the other as it is, so both may be open.
- All of it works again and again.

**Example.** On route 7A the button says `Show 4 stops between`. One click shows Clock Tower, District Hospital, Stadium and Ring Road, and the button says `Hide stops`.
