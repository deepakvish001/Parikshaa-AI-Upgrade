## The idea

A move is not a copy. The text of a slip lies somewhere on the disk, and the folder only holds its name. `rename` changes the name and the folder; the text itself is not touched. So it is quick for a large file too, and there is never a moment with two slips.

## Step by step

**1. Read the names.** `readdir` gives `2026-11-03-a12.txt`, without the way to it. Put the folder in front again with `join`, or Node looks in the current folder. Node promises no order for the names; here none is needed.

**2. Decide by the whole name.** The pattern cuts a slip into the month and the rest, and gives `null` for all other papers:

```js
const slip = /^(\d{4}-\d{2})-(\d{2}-.+\.txt)$/;
```

**3. Make the folder, then move.** `rename` makes no folders. `mkdir` with `recursive` makes `kept` and the month in one call.

**4. Wait for each step.** `drawer.js` looks into the drawer as soon as your promise is fulfilled.

## Look first, or just do it?

Without `recursive`, `mkdir` throws `EEXIST` when the folder is there. You could ask `existsSync` before each call. With `recursive` you need not ask: it means "see to it that this folder is there", and that is true on every evening. `rm` has a similar word, `{ force: true }`: no error if the file is already gone.

## Common mistakes

- **Making the month's folder only once.** The first evening works. Then a late slip for November comes, and the program stops at a folder that exists.
- **`forEach` with an async function.** `forEach` waits for nobody, so `putAway` is over while every slip still lies in the drawer.
- **Writing the text anew and forgetting the old file.** Next evening the same slips are counted again.
- **`includes("tmp")`.** It throws `tmp-beds.txt` away. What `rm` removes does not go to a bin.

And one that nobody sees: `rename` replaces a file of the same name without a word. That is why the day stays in the name; with `a12.txt` alone, a room's second slip would wipe out its first.

## At work

Uploads, logs and reports are sorted into folders by date in just this way, by a small program that runs each night and must not mind running twice.

## The whole solution

[[code-tabs]]
