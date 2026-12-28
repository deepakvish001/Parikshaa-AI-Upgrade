## The idea

A good command line program speaks to two readers. **Standard output** is for the result, and another program may read it. **Standard error** is for the person, when something is wrong. The **exit code** tells the shell which of the two happened. So the program first reads everything and looks at it, and only prints a result once nothing can go wrong any more.

## Step by step

**1. The words.** `process.argv` starts with Node and the script, so the user's words begin at place 2. Take `--out` and the word after it out of the list, and the ledger's name is what is left.

**2. The text.** `readFileSync(0)` reads standard input, because 0 is its number. Put the read inside `try`, so that a missing file gives one plain line and not Node's long error.

**3. The lines.** Go over all of them and keep the wrong ones in a list:

```js
const found = /^(\d{4}-\d{2}-\d{2}) (\d+(?:\.\d+)?)$/.exec(line.trim());
if (found === null) wrong.push(`line ${i + 1}: ${line.trim()}`);
```

**4. Decide.** If the list is not empty, print it with `console.error` and leave with `process.exit(2)`. Only after this may the file be written.

**5. Exact sums.** `0.1 + 0.2` is `0.30000000000000004`. Count whole numbers instead: millilitres for the milk, paise for the money. Divide once, at the end.

## Common mistakes

- **Stopping at the first wrong line.** The user mends it, runs again, and finds the next one. Name them all at once.
- **`console.log` for a mistake.** The message then lands inside `node milk.js ledger.txt > bill.txt`.
- **Writing the file first.** A wrong ledger then leaves a bill that looks right.

## The whole solution

[[code-tabs]]
