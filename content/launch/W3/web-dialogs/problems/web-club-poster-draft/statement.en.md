The photo club edits its poster in a form. One wrong key, and all the typing is gone. Both dialogs, `#editor` and `#ask`, are in the HTML. **Write `script.js`.** The HTML and the CSS are fixed.

**Opening.** `Edit poster` (`#edit`) opens `#editor` as a **modal**. The fields `Title` and `Details` hold the texts that are on the poster now (`#poster-title`, `#poster-line`).

**`Save`** writes both fields to the poster and closes the form. It never asks.

**`Close` or the `Escape` key in the form**

- Are both fields just as at the opening? Then the form closes at once. This also holds when a text was changed and then typed back.
- Is anything different? Then the form stays open and `#ask` opens over it, also as a modal.

**In `#ask`**

- `Keep writing` or `Escape` closes the question only. The typed text is still there, and the focus is where it was in the form.
- `Throw away` closes both dialogs. The poster stays as it was.

After the form closes, the focus is on `Edit poster`.

**Escape again and again.** With changed text, `Escape` opens the question, the next closes it, the next opens it, however often, with no other key or click between. The form stays.

**Example.** Type `Night walk` as the title and press `Close`, then `Throw away`. The poster still says `Monsoon photo walk`, and so does the form when it opens again.
