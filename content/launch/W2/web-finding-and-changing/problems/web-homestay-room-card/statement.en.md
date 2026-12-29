**Finish the function `openRoom(card)` in `script.js`** so that the big panel shows the chosen room. Now only its name changes.

`card` is the element of the chosen card. Its facts are in the attributes `data-name`, `data-view`, `data-per-night`, `data-beds` and `data-phone`. The name line is written for you.

After the call:

- `#picture`: its `alt` text is `data-view`. (`page.js` has already changed the picture.)
- `#price`: `₹900 a night`, with the number from `data-per-night`
- `#beds`: `Beds left: 2`, with the number from `data-beds`
- `#call`: the link leads to `tel:` and the phone, for example `tel:+910000000011`

**When no bed is left** (`data-beds="0"`) the button `#book` is disabled and the note `#full` is shown. **In every other room** the button works and the note is hidden, also right after a full room.

`page.js` calls your function with the first card when the page opens, and each time someone presses a card.

**Example.** `Lake room`: `₹900 a night`, `Beds left: 2`, the button works. `Apple loft`: `₹650 a night`, `Beds left: 0`, the button is disabled and the note is there.
