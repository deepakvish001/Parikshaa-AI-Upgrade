## The idea

A file in Node is a **module**: a small room with its own door. A name made inside stays inside. Nobody else can see `prices` until the file says `export`, and nobody gets it without asking for it with `import`.

So the question is not "where do I cut?" but "what changes for its own reason?". Prices change every month, sums almost never, and the words on the screen when the desk wants it. That gives three files.

## Cutting it, one file at a time

**1. The list goes first**, since it needs nobody:

```js
export const prices = { shirt: 8, trousers: 12, towel: 5, sheet: 15 };
```

**2. Then the sums.** `billFor` uses `prices`, so `bill.js` must import it. The braces mean "the export with this name":

```js
import { prices } from "./prices.js";
```

**3. The desk comes last.** `bill.js` gives one main thing, `billFor`, as its default, and a small helper by name. A default export is imported without braces, a named one inside them.

A browser page often has a tool that adds `.js` for you. Node itself does not guess: it wants `./` for your own file, and the whole name.

## Common mistakes

- **Copying the list into `bill.js`.** The bill looks right today. Next month Salma changes `prices.js`, and the old prices are still charged. One fact should live in one place.
- **Leaving the printing in `bill.js`.** An import runs the whole file. Then every program that only wants the sum prints a bill as well.
- **Mixing up the two kinds.** `import { billFor }` looks for an export with that name. The default export's name is `default`, so Node stops before the first line and says that the name is not provided.

## At work

A price, a tax rate or a list of cities usually sits in a file of its own. The person who changes it then sees a change of one line, and so does the one who reviews it.

## The whole solution

[[code-tabs]]
