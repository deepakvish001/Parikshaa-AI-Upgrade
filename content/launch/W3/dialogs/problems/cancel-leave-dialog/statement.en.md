On the hostel's leave page one wrong tap can cancel a trip. The page should ask first. The `<dialog id="confirm">` is already in the HTML. **Write `script.js`.** The HTML and the CSS are fixed.

**Opening**

- A click on a `Cancel leave` button opens the dialog as a **modal**: the page behind it cannot be used.
- `#confirm-what` shows the name of that leave, for example `Goa trip`.
- The focus goes to `Keep it` (`#keep`), the safe answer. Note that `Yes, cancel it` stands first in the HTML.

**`Keep it`, or the `Escape` key**

- The dialog closes and nothing is cancelled.
- The focus goes back to the `Cancel leave` button that opened the dialog.

**`Yes, cancel it`** (`#yes`)

- The dialog closes, and the `<li>` of that leave is removed. The other leaves stay.
- `#left` says how many are left: `2 leaves planned`, `1 leave planned`, or `No leave planned`.
- The button that opened the dialog is gone now, so the focus goes to the heading `#title`. It has `tabindex="-1"` for this.

All of it must work again and again on the same page, also after `Keep it` was chosen for another leave.
