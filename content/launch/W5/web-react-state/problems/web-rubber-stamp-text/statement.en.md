**Make the component `StampDesk` in `stamp-desk.jsx` work**: what is typed shows on a rubber stamp in capitals, and only some characters are allowed. The other files are fixed. Keep the label `Words on the stamp` and the id `stamp`.

- With each key, `#stamp` shows the words from the field in capital letters. The field itself keeps small letters small.
- Only the English letters `a` to `z`, digits and spaces get into the field, **12 characters** at most. Anything else never stands in the field. This rule is written for you in `allowed.js`: `keepAllowed("Ravi@Tea")` gives `"RaviTea"`.
- When the field is empty, `#stamp` says `YOUR TEXT`.
- **Clear** empties the field, so the stamp says `YOUR TEXT` again. After it, typing works as before.

**Example.** Type `Ravi@Tea`: the field holds `RaviTea` and the stamp says `RAVITEA`. Click Clear: the field is empty and the stamp says `YOUR TEXT`.
