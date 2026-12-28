## The idea

Who reads what a program writes? Often two different readers. The **result** goes into a file or into the next program. The **message** is for a person who has to do something about it. If both came the same way, `Cannot read D:x` would stand in the middle of the orders, and Bhola would load the van by it.

There is a third reader: the script or the tool that started the program. It reads no text at all. It looks at one number, the exit code, and 0 means "well done".

## Step by step

**1. Judge the word as it was typed.** The rule is about how the word is written, so test it before you turn anything into a number:

```js
/^[A-D]:\d+$/.test(word)
```

`^` and `$` hold the pattern to the whole word, `[A-D]` is one of the four blocks, and `\d+` is one digit or more.

**2. Choose the way out.** Good words go to `console.log`, bad ones to `console.error`.

**3. Note the failure and go on.** `process.exitCode = 1` only writes the number down. The loop runs on, and Node hands the number over when the program ends. No later line sets it back to 0.

**4. No words.** The loop has nothing to do here, so without a word from you the program would end in silence, with 0. Say it, and set the code.

## Common mistakes

- **`process.exit(1)` inside the loop.** It ends the program on the spot, and the good orders after the bad one never come out.
- **Trusting `Number`.** `Number("")` is 0, so `B:` turns into an order for 0 cans.
- **Asking `if (!Number(cans))`.** This throws away `B:0`, which is a good order.
- **Forgetting the exit code.** The messages are right, but no script can see that something failed.

At work the exit code decides a lot. In `npm test && npm run deploy` the second command runs only if the first ended with 0.

## The whole solution

[[code-tabs]]
