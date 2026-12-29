**Write `script.js`** for the notices under a bell. HTML and CSS are fixed. The button `#bell` and the panel `#notices` stand in `#notice-box`. The closed panel has `hidden`.

**Opening.** A click on the bell opens the panel, the next closes it. Focus stays on the bell. The bell's `aria-expanded` is `"true"` while open, else `"false"`.

**Closing**

| What the user does | Where focus is then |
|---|---|
| presses `Escape`, wherever focus is | on the bell |
| clicks outside `#notice-box` | where the click put it, for example the search field |
| leaves `#notice-box` with `Tab` or `Shift+Tab` | on the next element, for example `Profile` |

While the panel is closed, `Escape` does nothing.

**`Mark as read`**

- Its `<li>` is removed, and `#count` shows how many are left.
- The panel **stays open**, and focus goes to the heading `#notices-title`.
- After the last notice `#count` is `0`, and `#none` is seen.

A click inside the panel never closes it, also on plain text.

**Example.** Open the panel and mark the library notice as read: still open, two notices, `#count` says `2`. Click the search field: the panel closes, and you can type at once.
