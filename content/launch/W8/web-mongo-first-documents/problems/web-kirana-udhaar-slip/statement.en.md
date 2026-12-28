When a customer buys on udhaar, the shop makes a slip in the collection `slips`:

`{ _id: ObjectId("665f00000000000000000003"), customer: "Sunita Rao", paise: 8250, paid: false }`

Its `_id`, made by MongoDB, is the slip number. Customers read it out, so it may be typed wrongly.

**Finish `slip.js`**, so that `node slip.js 665f00000000000000000003` prints `Sunita Rao: ₹82.50, Not paid`. There are three outcomes:

| Outcome | Prints | Exit code |
|---|---|---|
| the slip is there | customer, amount, `Paid` or `Not paid`, as above | 0 |
| a proper slip number, but no slip has it | `No slip has this number` | 1 |
| not a slip number at all | `This is not a slip number` | 2 |

- A slip number has exactly 24 characters, each a digit or a letter from a to f. Capital letters mean the same as small ones. Anything else, even an empty text, is not one.
- The amount is kept in paise. Print rupees with exactly two decimals and no commas: `₹0.05`, `₹1234.50`.
- Print with `console.log`, and set `process.exitCode`.

What is new: an `ObjectId` is a type of its own, not text, although it is printed like text. The package `mongodb` exports `ObjectId`. `new ObjectId(text)` makes one and throws if the text cannot be one. `ObjectId.isValid(text)` only asks.
