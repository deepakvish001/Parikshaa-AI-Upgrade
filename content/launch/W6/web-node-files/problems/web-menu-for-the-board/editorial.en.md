## The idea

A program that works on a file nearly always has three steps: read the text, change it, write it. Only the first and the last speak to the disk. In the middle you have a plain string, and there you use the JavaScript you already know.

What does the disk hold? Not letters, only bytes: numbers from 0 to 255. `J` is one byte, `₹` is three. `"utf8"` names the rule that turns bytes into letters. Leave it out and `readFile` hands you the bytes in a `Buffer`, as the starter showed.

## Step by step

**1. Read.** `await` matters: without it `menu` is a promise, and a promise has no `split`.

**2. Change.** Cut the text into lines and drop the empty ones. Most editors end a file with a line end, so the last piece after `split("\n")` is often an empty text.

```js
const lines = menu.split("\n").filter((line) => line !== "");
```

**3. Write.** `join("\n")` makes one text out of the list again, and one `writeFile` puts it on the disk.

## Common mistakes

- **`appendFile` in place of `writeFile`.** It adds at the end. The first evening looks right; on the second, yesterday's dishes are still on the board.
- **Giving `writeFile` the list.** It writes the pieces one after another with nothing between them, so all dishes stand in one line.
- **Typing `menu.txt` into the program.** Then the words in the command do nothing.

## With await, or Sync?

`readFileSync` stops the whole program until the disk has answered. A small program with one job, run by one person, loses nothing by that. A server is different: while it stands still, everybody else waits too. There, use the promises.

## At work

Reports, price lists and settings all pass through programs of this shape. Here a file's name comes from the person who typed the command, so it is right to look for it in the current folder.

## The whole solution

[[code-tabs]]
