**Finish `slip.js`**, so that `node slip.js 665f00000000000000000003` prints `Sunita Rao: ₹82.50, Not paid`. A loan is a slip in `slips`:

`{ _id: ObjectId("665f00000000000000000003"), customer: "Sunita Rao", paise: 8250, paid: false }`

The `_id` is the slip number. It may be typed wrongly.

| Outcome | Prints | Exit code |
|---|---|---|
| the slip is there | customer, amount, `Paid` or `Not paid`, as above | 0 |
| a proper slip number, but no slip has it | `No slip has this number` | 1 |
| not a slip number at all | `This is not a slip number` | 2 |

- A slip number is exactly 24 characters, each a digit or a letter a to f. Capitals mean the same. Anything else, even an empty text, is not one.
- The amount is in paise. Print rupees with exactly two decimals, no commas: `₹0.05`, `₹1234.50`.
- Print with `console.log`, and set `process.exitCode`.

An `ObjectId` is its own type, not text. `mongodb` exports `ObjectId`. `new ObjectId(text)` makes one and throws if it cannot. `ObjectId.isValid(text)` only asks.
