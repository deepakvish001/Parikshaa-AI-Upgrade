**Change `donor-roll.tsx`** so a donor roll grows page by page; its button does nothing yet. `donorPage(2)` gives page 2, `last` tells whether more follow. Other files are fixed. Keep classes `donor`, `name`.

- **Show more names** adds the next page's names below. Focus goes to the first new `donor` row.
- **While it waits**, names stay, button says `Loading more names…`. Pressing asks nothing.
- **When the page fails**, the names stay, an element with `role="alert"` says `Could not bring more names.`, and the button says `Show more names` again. It asks for the same page, and the `alert` goes at that press.
- **After the last page** the button is gone and a line says `That is everyone: 10 names.`, with the number of rows shown.
- **Nobody stands there twice.** A new gift pushes others down, so the next page can repeat a row you have: leave it out. The new gift itself need not appear. Two donors can have the same name; their `id` differs.

No type errors.

**Example.** One press: `8` rows, and the focus is on Tenzin Dolma. A second press: `10` rows and no button.
