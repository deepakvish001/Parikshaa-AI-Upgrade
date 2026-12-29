**Write `script.js`** so that the jersey shows the name while the player is still typing it.

The page has a text field `#name-field` and, on the back of the jersey, the line `#back-name`. `script.js` has found both. The text in the field is `field.value`.

**What the jersey shows**

- `#back-name` shows the name as typed: `Asha` stays `Asha`, and `M S Rao` keeps the spaces between its parts.
- Spaces before the first letter and after the last are not part of the name.
- If the field is empty, or only spaces, `#back-name` says `YOUR NAME`. It says so when the page opens too; that text is in the HTML.

**When**

The jersey changes with **each key**, while the player is still in the field. No button, no Enter. It is right after every change, also when letters are removed.

**Example.** Someone types `Ravi`. The jersey shows `R`, then `Ra`, `Rav` and `Ravi`. Then they empty the field, and it says `YOUR NAME` again.
