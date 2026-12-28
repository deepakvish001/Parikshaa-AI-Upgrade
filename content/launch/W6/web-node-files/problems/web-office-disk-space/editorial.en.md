## The idea

A folder holds files and folders, and each of those holds files and folders again. You cannot know how many levels there are, so no number of loops inside loops is enough. A function that calls itself has as many levels as the disk has.

## Step by step

**1. One folder.** `sizeOf(folder)` goes through what lies there. A file adds its size. A folder adds whatever `sizeOf` gives for it. An empty folder ends the walk by itself: nothing to go through, so 0.

**2. Ask what a thing is.** `readdir` with `{ withFileTypes: true }` gives entries in place of names, and each has a `name` and `isDirectory()`. That saves one `stat` for each folder.

**3. Ask how big it is.** `stat` reads the size from the disk's own notes and never opens the file. A film of 2 GB is asked about as quickly as a note.

**4. The top.** One call for each folder there, then one `sort`. The names decide only if the bytes are equal, that is, if the difference is 0:

```js
list.sort((a, b) => b.bytes - a.bytes || (a.name < b.name ? -1 : 1));
```

## The short way

`readdir(folder, { recursive: true })` walks down for you and gives every path below, such as `mess/october`. Then one loop is enough. But the folders are in that list too, so ask `isFile()` before you add.

## Common mistakes

- **`text.length`.** It counts JavaScript's characters. `₹1800` has 5 of them and takes 7 bytes.
- **Adding the size of folders.** It is what the disk needs for the list of names, and it differs from computer to computer.
- **A dot in the name.** `old.txt` can be a folder. Only the disk knows.
- **`total += await …` inside `Promise.all`.** JavaScript reads the old `total`, then waits. All of them have read 0, and the last one to finish writes over the rest. Get the number first, then add it in one step, or let each call return its number and add up the list.

## At work

Backup, search and build tools all walk trees like this. They take care of one more thing: a link that points back to a folder above would lead them round for ever, so they do not follow links.

## The whole solution

[[code-tabs]]
