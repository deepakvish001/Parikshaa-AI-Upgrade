Lata wrote this notice for her housing society. Two lines that are only for her show to everyone. And some finished lines are missing.

A **comment** is a note that stays in the file and does not show on the page. It starts with `<!--` and ends with `-->`:

```html
<!-- <p>Ask Ravi for the hall key.</p> -->
<p>The exam is on Monday.</p>
```

The page shows only the exam line. Everything between the two marks is hidden, tags too.

**Repair `index.html`:**

- **Hide two lines.** `Lata: ask the cleaner for a lower price.` and `Lata: print this on yellow paper.` Put each whole line, with its `<p>` tags, in its own comment. Do not delete them.
- **Bring one line back.** `Drinking water is kept at Gate 2.` is ready now. Delete the two marks round it.
- **Close one comment.** The note about the phone number ends with `->`. That is no end mark, so the browser hides everything after it. End it with `-->`.

Keep all other words and the order.

`notes.js` writes the dark line under the notice. It counts the comments in your file. When you are done, it says `Hidden notes in this file: 3`, and the notice has five lines.

Hidden is not secret: anyone can open the page's source, which is this same file, and read your comments. Never put a password there.
