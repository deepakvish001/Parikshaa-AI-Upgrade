Salma's laundry program is one file, `desk.js`. Every month the prices change, and Salma has to look for them in the middle of the code. **Split the program into three files.** What it prints stays the same:

```
node desk.js shirt:3 towel:2
```

```
Pieces: 5
To pay: ₹34
```

| File | What it holds |
|---|---|
| `prices.js` | The price list, as the **named** export `prices`. No other export |
| `bill.js` | The function `billFor` as the **default** export, and `countPieces` as a **named** export. It takes the prices from `prices.js` |
| `desk.js` | Reads the words and prints the two lines |

`prices.js` and `bill.js` print nothing themselves.

A file gives something away with `export`, and another file asks for it with `import`:

```js
export const blocks = ["A", "B"];         // named
export default function greet(name) {}    // default, one per file

import greet, { blocks } from "./hello.js";
```

Node finds your own file only when the path starts with `./` and has its ending, `.js`.

**Others use your files too**

- Next month Salma puts a new `prices.js` in place of yours: the same export, other prices, perhaps other things.
- Tenzin has another `desk.js`, which begins with `import billFor, { countPieces } from "./bill.js"`.

Both must work with the rest of your files. Everything in a bag is always on the price list.
