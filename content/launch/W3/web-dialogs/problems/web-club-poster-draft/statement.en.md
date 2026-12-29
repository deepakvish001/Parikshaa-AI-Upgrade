**Write `script.js`** so that typed text of a poster is not lost by one wrong key. Both dialogs `#editor` and `#ask` are in the HTML. HTML and CSS are fixed.

**Opening.** `Edit poster` (`#edit`) opens `#editor` as a **modal**. The fields `Title` and `Details` hold the poster's present texts (`#poster-title`, `#poster-line`).

**`Save`** writes both fields to the poster and closes the form. It never asks.

**`Close` or `Escape` in the form**

- Both fields just as at opening? The form closes at once. This also holds when a text was changed and typed back.
- Anything different? The form stays open and `#ask` opens over it, also modal.

**In `#ask`**

- `Keep writing` or `Escape` closes only the question. The text is there, and focus is where it was in the form.
- `Throw away` closes both dialogs. The poster stays as it was.

After the form closes, focus is on `Edit poster`.

**Escape again and again.** With changed text, `Escape` opens the question, the next closes it, the next opens it, however often, with no other key or click between. The form stays.

**Example.** Type `Night walk` as title, press `Close`, then `Throw away`. The poster still says `Monsoon photo walk`, and so does the form when opened again.
