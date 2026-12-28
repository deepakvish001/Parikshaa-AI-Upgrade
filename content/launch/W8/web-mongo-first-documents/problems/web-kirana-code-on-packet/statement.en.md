Every packet at Sharma Kirana Store has a code. It makes a good `_id`: you may give the `_id` yourself, and no two documents of a collection can have the same one. A code is **text**: `"0081"` and `"81"` are two different codes.

**Finish `code.js`** for the collection `products`. A document: `{ _id: "0081", name: "Parle-G 100 g", price: 10 }`, the price a number of rupees.

| Command | Case | Prints | Exit code |
|---|---|---|---|
| `node code.js 0081` | there is such a card | `0081: Parle-G 100 g, ₹10` | 0 |
| `node code.js 0099` | no card has it | `No item has the code 0099` | 1 |
| `node code.js add 0099 "Maggi 70 g" 14` | the code is free | `Added 0099` | 0 |
| `node code.js add 0081 "Marie 120 g" 25` | the code is taken | `0081 is already used` | 1 |

- Print with `console.log`. When a code is taken, the old card stays as it was.
- For exit code 1 set `process.exitCode = 1`. Unlike `process.exit(1)`, it still lets the client be closed.

New: `await products.findOne({ … })` gives one document that fits, or `null`. And an insert whose `_id` is taken throws an error with `error.code` equal to `11000`.
