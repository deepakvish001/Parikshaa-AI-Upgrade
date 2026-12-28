Last year's donor form was red all over before anyone had typed a letter, and people closed it. **Show the state of each field in `style.css`, only after it was used.** The HTML and `camp.js` are fixed.

A field is **used** when the person has changed it and left it, or has pressed "Keep my time".

| Field | Border | Note seen under it |
|---|---|---|
| Not used yet | `#9a8a9e` (given) | none |
| Used and wrong | `#b3261e` | its `.bad` note |
| Used and right | `#1d7a45` | its `.good` note, "Looks right" |

- This holds for every `input` and for the `select`.
- Both notes stand after each field; the given CSS hides them with `display: none`. Never show both.
- An **optional** field that is empty stays as if not used, also after the button. As soon as it is filled in and used, it is right or wrong like the others.
- A field that turned red turns green when its value is put right.

**Example.** Write "Rohan Das" as the name and 16 as the age, then press the button. The name is green with "Looks right", the age red with "Donors are 18 to 65 years old". The email, optional and empty, stays grey without a note.
