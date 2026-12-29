**Write `script.js`** for the calendar of a clinic visit. All other files are fixed. `visit.js` gives `today`, `isOpen(date)`, `monthName(date)` and `inWords(date)`.

**Grid.** `#month` shows the month, at first that of `today`. `#weeks` gets one `<tr>` a week, Monday to Sunday, only as many as needed. A day is a `<td role="gridcell">` with

- its number, and `inWords(date)` as `aria-label`;
- `aria-selected="true"` on the chosen day, `"false"` on others;
- `aria-disabled="true"` if not open.

Places outside the month are empty `<td>`s without a role.

**One stop for `Tab`.** One day has `tabindex="0"`, at first `today`; others `-1`. It is always the day that had focus last.

| Key on a day | |
|---|---|
| `ArrowLeft`, `ArrowRight` | one day back or on |
| `ArrowUp`, `ArrowDown` | one week back or on |
| `Home`, `End` | Monday or Sunday of that week |
| `Enter`, `Space` | chooses the day |

If a key leads out of the month, the grid turns to that month, with focus on the right day. Keys also reach days that are not open.

**Choosing.** A click focuses a day and chooses it. `#chosen` says `Your visit: Tuesday, 15 December 2026`. A day not open is never chosen; the old choice stays.

**`#prev` and `#next`** turn one month and keep focus. The `tabindex="0"` day keeps its number; in a shorter month it is the last day: 31 January, then 28 February.
