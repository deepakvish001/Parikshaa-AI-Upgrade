Each time Asha aaji opens the bhajan book on her phone, the letters are too small again and the page is bright. **In `song-book.jsx`, make a new book open the way the last one was left.** The other files are fixed. Keep the labels, the classes and the id `song`.

The buttons and the tick work: `#song` has the class `small`, `normal` or `large`, and `night` too when **Night page** is ticked.

- Keep both choices in `localStorage`, as soon as they change. The size goes under `book-size` as `small`, `normal` or `large`; the night page under `book-night` as `true` or `false`.
- A new book shows the kept size and the kept page. A tick that was taken away stays away.
- When nothing was kept yet, the size is Normal and the night page is off.
- When `book-size` holds any other word, the size is Normal.

To try it, **Close the book and open it again** takes the component away and puts a new one there. **Come from an old version of the book** first writes `huge` as the size and removes `book-night`.

**Example.** Press **Large** and tick **Night page**. Close the book and open it again: Large is still pressed, Night page is still ticked, and `#song` has `large` and `night`.
