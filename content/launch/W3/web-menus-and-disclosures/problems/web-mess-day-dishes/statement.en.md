The mess puts its week on one page. Only one day should be open at a time, but Meera wants to compare two days before she fills her leave form. So a day can be pinned. **Write `script.js`.** The HTML and the CSS are fixed.

Each `.day` has a `.toggle` button with the day's name, a `.dishes` part, and a `.pin` button inside that part. `Monday` is open in the HTML; the script starts from there.

**The button with the day's name**

- On a **closed** day: the day opens. Every other open day closes, but a **pinned** day stays open.
- On an **open** day: only that day closes, also when it is pinned. Closing takes the pin away, so the day is not pinned when it opens again.

**The `Pin` button**

- It pins the day, and the next click takes the pin away.
- Nothing opens or closes at that moment. A day that lost its pin closes when another day is opened next, like any other.

**What the page says**

| | Yes | No |
|---|---|---|
| Is the day open? `aria-expanded` on `.toggle` | `"true"` | `"false"`, and `.dishes` has `hidden` |
| Is it pinned? `aria-pressed` on `.pin` | `"true"` | `"false"` |

Several days may be pinned, and all of it works again and again.

**Example.** Pin Monday, open Tuesday: both are open. Open Friday: Tuesday closes, Monday and Friday are open.
