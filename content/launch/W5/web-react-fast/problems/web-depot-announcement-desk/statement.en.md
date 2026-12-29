**Change `depot.tsx` so that writing an announcement draws no row.** Now each letter draws all 12 rows of the bus board again; the strip on top adds one to `Rows drawn` for every row drawn. The other files are fixed.

- **While you write**, the preview and the letters left change with every letter, and `Rows drawn` stays as it is. This is so with **Late buses only** on, too.
- **Read out** draws no row either.
- **Late buses only** still works: the board and `#showing` follow it at once. What you have written stays.

Everything else goes on as now:

- `#left` counts down from 80, and `#preview` shows the words. With no words it says `Your words appear here`.
- **Read out** puts the words in `#last`, without spaces at the ends, empties the field and puts the focus back in it. If there are only spaces, it does nothing.

Keep the texts, labels, classes and ids. You may write more components in `depot.tsx`. Submit does not pass with a type error.

**Example.** Press **Count from here** and write `Bus to Wai is here`. The preview shows it, `#left` says `62 letters left`, and the strip still says `Rows drawn: 0`.
