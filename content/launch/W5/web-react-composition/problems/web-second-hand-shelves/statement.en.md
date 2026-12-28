At a second-hand market one part, `Shelf`, does the work for every shelf. The page, `market.jsx`, says how a thing looks: books are cards, cycles are rows. Now everything is still packed. **Write `Shelf` in `shelf.jsx`.** The other files are fixed.

- **The page gives** `label` for the search field, `items` (each with its own `id`), `textOf(item)` for the text to search in, and a function as children.
- **For each thing in sight** `Shelf` calls `children(item, { chosen, choose })` and puts the answer in an `li` of the `ul` with the class `shelf-list`.
- **`chosen`** is `true` or `false`. **`choose`** ignores what it is called with. It chooses this thing in place of the one before, or takes the choice back if this one is chosen.
- **The search** shows, as you type, the things whose text holds what is written, in the order of `items`. Capitals and spaces at both ends do not count.
- **No match:** `Nothing found` instead of the list, with the class `nothing`.
- **After a search** the choice still belongs to the same thing, even if that was out of sight. An open seller stays with its own book.
- Each shelf searches and chooses by itself.

**Example.** Write `narayan` in Search books: Malgudi Days and The Guide are left, and all 3 cycles stay.
