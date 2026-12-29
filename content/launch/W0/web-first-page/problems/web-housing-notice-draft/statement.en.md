**Repair the comments in `index.html`** so the notice shows exactly the right lines.

A **comment** is a note that stays in the file and does not show on the page. It starts with `<!--` and ends with `-->`; everything between is hidden, tags too:

```html
<!-- <p>Ask Ravi for the hall key.</p> -->
<p>The exam is on Monday.</p>
```

Do three things:

- **Hide two lines.** `Lata: ask the cleaner for a lower price.` and `Lata: print this on yellow paper.` Put each whole line, with its `<p>` tags, in its own comment. Do not delete them.
- **Bring one line back.** `Drinking water is kept at Gate 2.` is ready. Delete the two marks round it.
- **Close one comment.** The note about the phone number ends with `->`, which is no end mark, so everything after it is hidden. End it with `-->`.

Keep all other words and the order. `notes.js` counts the comments. When you are done it says `Hidden notes in this file: 3`, and the notice has five lines.

Anyone can read comments in the page's source, so never put a password there.
