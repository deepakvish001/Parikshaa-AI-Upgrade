The village dairy keeps two sheets, morning and evening. A row is added every day, so no row has a class of its own. **In `style.css`, choose the elements by their place.**

A place is written after a colon:

- `li:first-child` is an `li` that is the first child of its parent; `li:last-child` is the last.
- `li:nth-child(4)` is the fourth child, `li:nth-child(4n)` every fourth: 4, 8, 12, …
- `li:nth-of-type(4)` counts only the `li` elements and skips every other tag.

**In the body rows of each `.ledger` table:**

- The tanker comes every third day. The `tr` of rows 3, 6, 9 and so on gets `background-color: rgb(207, 230, 243)`.
- The newest row, always the last, gets `font-weight: 700`.
- The day, the first `td` of each row, gets `color: rgb(20, 83, 125)`.

The dark head row keeps its look.

**In each `.member` card:** the second `p` is the money due. It gets `color: rgb(168, 50, 30)` and `font-weight: 700`. Some cards also have a tag (a `span`) after the name.

The button "Add a day" puts one row at the end of both sheets, and your rules must stay true. Example: morning opens with 8 rows and row 8 is bold. After one click row 9 is bold with the tanker colour, and row 8 is plain.
