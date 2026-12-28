Ramdin mends shoes in the order they came. On each card he types a note, like `Use black thread`. But when the first pair is done and leaves the line, his notes stand under the wrong shoes. Try it: type a note for the Brown sandals, then press **First pair done**.

**Repair the component `RepairLine` in `repair-line.jsx`.** The other files are fixed. `RepairLine` gets the prop `pairs`, an array. Each pair has an `id` of its own. `PairCard` draws one card with its note field.

- Show one `li` for each pair, in the order of the array, with its `PairCard` inside.
- A note stays with its own pair when the first pair leaves, and also when a new pair comes at the end.
- A card without a note keeps an empty field.
- When `pairs` is empty, show the text `No pair is waiting` and no list.

Both buttons are ready. They change `pairs` for you.

**Example.** Type `Use black thread` for the Brown sandals and press **First pair done**. The Brown sandals are now first and still have `Use black thread`. The note of the School shoes is empty.
