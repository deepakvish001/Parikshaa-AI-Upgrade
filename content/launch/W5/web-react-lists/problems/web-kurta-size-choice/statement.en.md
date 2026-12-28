A family orders kurtas for a wedding. Every person has the same part, `SizeChoice`, but the page uses it in two ways. Now it always goes its own way: press `42` for Elder brother and it is marked, though the shop has none. **Change `size-choice.jsx`** so that both ways work. The other files are fixed.

The part gets `label`, `sizes`, `onChange` and one of these two:

- **`defaultValue`**: the size marked at the start. From then on the part looks after itself and marks what is pressed.
- **`value`**: the page decides. The part always marks the size in `value`. A press only asks; if the page refuses, the old size stays marked.

**In both ways** each press calls `onChange` with the size that was pressed.

- `0` is a size too.
- `value` can be `null`: the page still decides, and no size is marked. Only `undefined` means that `value` was not given.
- Every size stays a button with its number as text. `aria-pressed` is `true` on the marked one and `false` on the others.

**Example.** Press `42` for Elder brother: the message says `Size 42 is finished. Nothing changed.` and `40` stays marked. Press `36`, then **Same size for both**: Younger brother has `36` too.
