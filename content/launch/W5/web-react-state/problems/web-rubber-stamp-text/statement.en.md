Kamal bhai cuts rubber stamps, and people want to see the stamp before they pay. The desk is drawn, but the field and the stamp do not know each other. **Make the component `StampDesk` in `stamp-desk.jsx` work.** The other files are fixed. Keep the label `Words on the stamp` and the id `stamp`.

- With each key, `#stamp` shows the words from the field in capital letters. The field itself keeps small letters small.
- Only the English letters `a` to `z`, digits and spaces get into the field, **12 characters** at most. Anything else never stands in the field. This rule is written for you in `allowed.js`: `keepAllowed("Ravi@Tea")` gives `"RaviTea"`.
- When the field is empty, `#stamp` says `YOUR TEXT`.
- **Clear** empties the field, so the stamp says `YOUR TEXT` again. After it, typing works as before.

**Example.** Type `Ravi@Tea`: the field holds `RaviTea` and the stamp says `RAVITEA`. Click Clear: the field is empty and the stamp says `YOUR TEXT`.
