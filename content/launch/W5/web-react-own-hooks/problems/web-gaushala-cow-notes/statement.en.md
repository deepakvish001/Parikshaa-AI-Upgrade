A gaushala keeps a note, a tick and the feed for each cow. The page is ready, but its hook `useSaved` forgets everything and mixes up the cows. **Write `useSaved` in `use-saved.ts`.** The other files are fixed.

`const [value, setValue] = useSaved(key, first)`

- It works like `useState`, but the value is kept in `localStorage` under `key`, as `JSON.stringify` writes it. It outlives closing the page.
- `value` is `first` when nothing is kept under the key, or a text that `JSON.parse` cannot read. That is no error. A kept `0`, `false` or `""` is a real value.
- **The key may change.** The page has one card, and each cow has keys of its own, such as `ganga/note`. With another key, the hook gives that key's value.
- `setValue` takes a new value, or a function that gets the newest value and returns the next one. Two such calls in one click both count.
- **Only `setValue` writes**, and only under its key. Looking at a cow changes nothing there.

The panel **Kept in this browser** lists each key with its text. Submit does not pass with a type error.

**Example.** The page opens with Ganga and the note `Likes jaggery`. Choose Surabhi: the note is empty. Write `Kicks`, go to Ganga: `Likes jaggery`. Back to Surabhi: `Kicks`.
