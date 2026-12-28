The gate of Tapti Hostel notes every parcel. A parcel is on a shelf, taken, or sent back, and each of the three has its own facts. **Write the function `line` in `line.ts`**, which gives the text for one parcel. The other files are fixed.

The type `Parcel` is in `parcels.ts`: open it first. Its field `kind` says which of the three it is.

| `kind` | The text |
|---|---|
| `waiting` | `Riya Shah: shelf 4` |
| `collected` | `Imran Ali: taken by Dev` |
| `returned` | `Kabir Rao: sent back, wrong room` |

- `by` is there only when a friend took the parcel. Without it the text ends in `the owner`: `Tara Bose: taken by the owner`.
- Shelf `0` is a real shelf, the one below the desk: `Joseph Lobo: shelf 0`.

**The types must agree.** The file you get has a type error: it asks each parcel for a shelf. Submit does not pass while there is one. Do not hide it with `any` or `as` in `line.ts`.

**Example.** For **Today** the page lists four parcels, from `Riya Shah: shelf 4` to `Meher Gill: shelf 2`.
