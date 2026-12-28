The gully cricket team is getting new jerseys, and each player wants to see their name on the back before it is printed. **Write `script.js`** so that the jersey shows the name while the player is still typing it.

The page has a text field `#name-field` (Name on the jersey) and, on the back of the jersey, the line `#back-name`. `script.js` has already found both. The text in the field at any moment is `field.value`.

**What the jersey shows**

- `#back-name` shows the name just as it is typed: `Asha` stays `Asha`, and `M S Rao` keeps the spaces between its parts.
- Spaces before the first letter and after the last one are not part of the name.
- If the field is empty, or holds only spaces, `#back-name` says `YOUR NAME`. It says so when the page opens too; that text is already in the HTML.

**When**

The jersey changes with **each key**, while the player is still in the field. There is no button, and nobody has to press Enter. It is right again after every change, also when letters are taken away.

**Example.** Someone types `Ravi`. The jersey shows `R`, then `Ra`, `Rav` and `Ravi`. Then they empty the field, and the jersey says `YOUR NAME` again.
