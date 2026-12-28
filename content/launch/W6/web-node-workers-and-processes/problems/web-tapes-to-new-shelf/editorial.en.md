## The idea

`execFile` waits for the end and gives you all the output at once, up to 1 MB; over that it kills the program. `spawn` gives you the output as a **stream**, while the program works. So you keep only what you need from each line, and the box may be as big as it likes. What is left to know is when the output is over, and how the program ended.

## Step by step

**1. Start it.** `stdio` says what happens to its standard input, output and error:

```js
{ stdio: ["ignore", "pipe", "inherit"] }
```

It reads nothing, its output comes to us, and its errors go where ours go. Errors that you take as a stream and never read are lost, and when there are many, the other program stops and waits for you.

**2. Lines, not pieces.** A piece may end in the middle of a line or of a letter. `createInterface` from `node:readline` keeps the half until its other half comes, and also gives the last line, with or without a line end.

**3. The end.** `"exit"` says that the program is gone. Its output may still be on the way, or be written by a helper that it started. `"close"` comes when the output is closed too, so wait for that one:

```js
const closed = once(copier, "close");
```

Ask for it **before** you read. The event comes once, and nobody repeats it for somebody late.

**4. Code or signal.** `"close"` gives two values, and one of them is `null`. After a kill the code is `null`, and `process.exitCode = null` means 0. Hence `code ?? 1`.

## Common mistakes

- **`text += piece`** makes text of each piece by itself. A cut letter becomes �, and a new voice appears in the report.
- **`piece.toString().split("\n")`** gives half lines at both ends of every piece.
- **Only `if (code !== 0)`** for a failure. It prints "ended with null" after a kill.

In a terminal, `echo $?` shows 137 for a program killed by SIGKILL: 128 and the signal's number, 9.

## The whole solution

[[code-tabs]]
