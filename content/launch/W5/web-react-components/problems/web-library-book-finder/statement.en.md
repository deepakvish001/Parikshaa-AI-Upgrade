A library's field finds nothing yet. **Write `finder.tsx`**: the reader types, picks a book, and it is reserved. The other files are fixed; keep the label.

`findBooks(text)` promises the books. One letter is answered after 2 seconds, a longer text much sooner, and `atlas` fails after 2 seconds. **Only the newest text counts**: an old answer or failure changes nothing. The locked button `Slow answers now` brings all that is on its way, the oldest last.

**The list** is open only when books were found for the text.

- The field: `role="combobox"`, `aria-controls="books"`, `aria-expanded` `"true"` or `"false"`.
- `#books`: `role="listbox"`.
- A book: `role="option"`, an id like `book-b3`, title and writer.
- The active option has `aria-selected="true"`, and `aria-activedescendant` on the field is its id. With none active, that attribute is absent.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous option; between the last and the first comes none |
| `Enter` | reserves the active book |
| `Escape` | empties the field |

A new text starts with none active. The focus stays in the field, after a click too.

**`Enter` or a click** adds the book to `<ReservedList books={…} />` and empties the field. A reserved book is still found, with `aria-disabled="true"` and the word `Reserved`; picking it changes nothing.

**`role="status"`** says

- field empty: `Type a title or a writer`
- just reserved: `Reserved: The Last Ferry`
- searching: `Searching…`
- found: `1 book found`, `3 books found`
- none: `No book found for zebra`
- failed: `The search failed. Change the text to try again.`

Submit does not pass with a type error.

**Example.** Type `river`: 2 books. `Slow answers now` brings the answer for `r`: still 2 books.
