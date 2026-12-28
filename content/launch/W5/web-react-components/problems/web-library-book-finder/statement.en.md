The library's page has a field that finds nothing. **Write `finder.tsx`**: the reader types, picks a book, and it is reserved. The other files are fixed; keep the field's label.

`findBooks(text)` promises the books. A short text is answered later than a long one, and `atlas` always fails. **Only the newest text counts**: an answer or a failure for an older one changes nothing.

**The list** is open when books were found for the text, else closed, also while searching.

- The field: `role="combobox"`, `aria-expanded` (`"true"` or `"false"`), `aria-controls="books"`.
- `#books`: `role="listbox"`, not seen while closed.
- A book: `role="option"`, the id `book-` and its id (`book-b3`), title and writer.
- The active option has `aria-selected="true"`, and `aria-activedescendant` on the field holds its id. With none active, that attribute is absent.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous option. After the last comes none, then the first; upwards the same |
| `Enter` | reserves the active book |
| `Escape` | empties the field |

A new text starts with none active. The focus stays in the field, also after a click on a book.

**Reserving**, by `Enter` or click, adds the book to `<ReservedList books={…} />` and empties the field. A reserved book is still found: its option has `aria-disabled="true"` and the word `Reserved`, and picking it changes nothing.

| When | `role="status"` says |
|---|---|
| field empty | `Type a title or a writer` |
| just reserved | `Reserved: How Kites Fly` |
| searching | `Searching…` |
| found | `1 book found`, `3 books found` |
| none | `No book found for zebra` |
| failed | `The search failed. Change the text to try again.` |

Submit does not pass with a type error.

**Example.** Type `the`: 3 books. `ArrowDown`, `Enter`: The Last Ferry is reserved.
