The donor roll shows four gifts, and its button does nothing yet. **Change `donor-roll.tsx`** so that the roll grows page by page. `donorPage(2)` gives page 2, `last` tells whether more follow. The other files are fixed. Keep the classes `donor` and `name`.

- **Show more names** asks for the next page and puts its names below the others. The focus then goes to the first new `donor` row.
- **While it waits**, all names stay and the button says `Loading more names…`. A press now asks for nothing.
- **When the page fails**, the names stay, an element with `role="alert"` says `Could not bring more names.`, and the button says `Show more names` again. It asks for the same page, and the `alert` goes at that press.
- **After the last page** the button is gone and a line says `That is everyone: 10 names.`, with the number of rows shown.
- **Nobody stands there twice.** A new gift moves all others one place down, so the next page can begin with a row you already have. Leave that row out. The new gift itself need not appear. Two donors can have the same name; their `id` differs.

Submit does not pass with a type error.

**Example.** One press: `8` rows, and the focus is on Tenzin Dolma. A second press: `10` rows and no button.
