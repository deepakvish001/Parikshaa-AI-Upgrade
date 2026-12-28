The student page keeps new notices under a bell. Opening them is easy; closing them at the right moment is the work. **Write `script.js`.** The HTML and the CSS are fixed.

The button `#bell` and the panel `#notices` stand together in `#notice-box`. The panel has `hidden` while it is closed.

**Opening.** A click on the bell opens the panel, and the next click closes it. The focus stays on the bell. `aria-expanded` on the bell is `"true"` while the panel is open, else `"false"`.

**Closing**

| What the user does | Where the focus is then |
|---|---|
| presses `Escape`, wherever the focus is | on the bell |
| clicks outside `#notice-box` | where the click put it, for example in the search field |
| leaves `#notice-box` with `Tab` or `Shift+Tab` | on the next element of the page, for example `Profile` |

While the panel is closed, `Escape` does nothing: the focus stays where it is.

**`Mark as read`**

- Its `<li>` is removed, and `#count` shows how many notices are left.
- The panel **stays open**, and the focus goes to the heading `#notices-title`.
- After the last notice `#count` is `0`, and `#none` can be seen.

A click inside the panel never closes it, also a click on plain text.

**Example.** Open the panel and mark the library notice as read: the panel is still open, with two notices, and `#count` says `2`. Click in the search field: the panel closes, and you can type at once.
