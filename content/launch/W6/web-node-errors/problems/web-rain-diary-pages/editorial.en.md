## The idea

When the file system says no, Node throws an `Error` with a short name in `error.code`. The message is for people and may change; the code is for programs. Three of them you meet all the time: **`ENOENT`** (no entry of that name), **`EEXIST`** (it exists already) and **`EISDIR`** (it is a directory).

A good `catch` handles only what it knows. Everything else it **throws again**, because a disk that is full must not be told as "no such page".

## Step by step

**1. Make the page in one step.** The flag `wx` means: write, but fail if the name is taken.

```js
writeFileSync(file, `${text}\n`, { flag: "wx" });
```

If you ask `existsSync` first, another program can make the page between your question and your writing, and its text is lost.

**2. What each command expects.** `ENOENT` in `show` means that the page is missing. In `new` it means that the folder is missing. So the list of known codes belongs to the command.

**3. Tell it or pass it on.** Look the code up. If it is not there, `throw error`: Node prints the error and ends with exit code 1. If it is, print with `console.error` and set the exit code. A script that called you can then act on 3, 4 or 5 without reading any words.

## Common mistakes

- **An empty `catch`, or one that says the same for all.** The keeper looks for a missing page while the path itself is wrong.
- **`console.log` for a failure.** In `node diary.js show july/20.txt > copy.txt` the message would land in the copy.
- **No exit code.** The shell then believes that all went well.

## The whole solution

[[code-tabs]]
