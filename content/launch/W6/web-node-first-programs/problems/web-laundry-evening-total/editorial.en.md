## The idea

This program gets two kinds of input, and each comes by its own way. **What changes with every run**, the list, comes through standard input. **What belongs to the place where it runs**, the rate, comes from the environment. So nobody has to touch the code when the list or the price is another one.

In both cases you get text, and it may look a little different from what you expect. The work is to clean it first and to count after that.

## Step by step

**1. From one text to lines.** `text.split("\n")` cuts at every line end. If the text ends with one, the last piece of the list is an empty text.

**2. Clean, then choose.** A line from Windows still has `\r` at its end. You cannot see it, but the line is not equal to `""`. `trim()` takes away spaces and line ends on both sides:

```js
const lines = text.split("\n").map((line) => line.trim());
const bags = lines.filter((line) => line !== "");
```

Now `bags` holds real bags and nothing else, so its length is the first answer. An empty list needs no special case.

**3. Add the pieces.** Split a line at the space, take the second part, make a number of it, and add.

**4. The rate.** `process.env.LAUNDRY_RATE ?? 8` takes 8 only when the variable is `undefined` or `null`. Then make a number of it.

## Common mistakes

- **`Number(process.env.LAUNDRY_RATE) || 8`.** `||` asks "is it true?", and the number 0 is not. On the free day everyone pays ₹8 a piece. `??` asks "is it there?", and that is the question here.
- **Counting `lines.length`.** The blank lines are in it too.
- **Always throwing the last line away.** If the list ends without a line end, that line is a bag.

At work a program often stands in the middle of a row, such as `cat evening.txt | node laundry.js`. It reads standard input and does not care who fills it. Passwords, addresses and prices come from the environment in the same way.

## The whole solution

[[code-tabs]]
