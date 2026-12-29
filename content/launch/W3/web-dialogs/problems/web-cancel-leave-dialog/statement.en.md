**Write `script.js`** so that the page asks before a leave is cancelled. The `<dialog id="confirm">` is in the HTML. HTML and CSS are fixed.

**Opening**

- A click on a `Cancel leave` button opens the dialog as a **modal**: the page behind cannot be used.
- `#confirm-what` shows the name of that leave, for example `Goa trip`.
- Focus goes to `Keep it` (`#keep`), the safe answer. Note that `Yes, cancel it` stands first in the HTML.

**`Keep it`, or `Escape`**

- The dialog closes and nothing is cancelled.
- Focus goes back to the `Cancel leave` button that opened it.

**`Yes, cancel it`** (`#yes`)

- The dialog closes, and the `<li>` of that leave is removed. Others stay.
- `#left` says how many are left: `2 leaves planned`, `1 leave planned`, or `No leave planned`.
- The opening button is gone, so focus goes to the heading `#title`, which has `tabindex="-1"`.

All of it must work again and again, also after `Keep it` was chosen for another leave.
