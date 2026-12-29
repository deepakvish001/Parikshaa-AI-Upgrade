**Finish `readRound` in `read.ts`** so that every readable house of the milk round file is kept, even if some rows are broken. Other files are fixed: `files.ts` opens the file, `House` and `Round` are in `round.ts`.

A row is a good house when it has all four:

| Field | Holds |
|---|---|
| `id` | a number; `0` is the tea stall |
| `name` | a text |
| `litres` | a number from `0` to `20` |
| `note` | a text, which may be empty |

- `houses` are the good rows, in file order. Any other row is left out: `null`, a list, a missing field, `"2"` for `2`.
- `leftOut` is how many rows were left out, and `litres` is the sum over the good houses.
- For anything but a list, return the reason `This file holds no list.` An empty list is fine.

**The types must agree.** `openFile` gives `unknown`, so the file you get has a type error. Look at the value. Write no `any`, no `as`, no `@ts-` comment, no `!` after a value and no `JSON.parse` in `read.ts`.

**Example.** The **Tuesday** file has four rows, one `null` and one with `"2"` litres. The page says `Houses: 2, litres: 2.5` and `Rows left out: 2`.
