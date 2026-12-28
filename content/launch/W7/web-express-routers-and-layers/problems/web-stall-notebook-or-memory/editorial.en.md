## The idea

`books.js` never asks where the books are. It calls `all`, `find`, `add` and `remove`, and anything that has these four can stand behind it. That set of methods is the **shape** of a store. Your work is a second store of the same shape, and the same shape means more than the same names: `null` and not `undefined`, `false` and not an error, a promise each time, and an object that the caller may change.

## Step by step

**1. Choose in one place.** `server.js` looks at `BOOK_FILE` once and hands the store to the routes. No `if` about files stands anywhere else.

**2. The first start.** Reading a file that is not there throws an error with the code `ENOENT`. That one means "an empty stall". Every other error is thrown on: if the file is damaged and you answer with an empty list, the next `add` writes over all that was there.

**3. The last id goes into the file.** With books 1, 2 and 3, remove 3 and add one. "The highest id plus one" gives 3 again, and an old bill for book 3 now speaks of another book. So the file holds `{"lastId": 3, "books": [...]}`.

**4. One change at a time.** A change is read, change, write, and each `await` lets another request in. Two adds that both read the old file both write their own list, and one book is gone. So each change waits for the one before it:

```js
const mine = last.then(async () => { /* load, change, write */ });
last = mine.catch(() => {});
```

The `catch` keeps one failed write from stopping all the later ones.

**5. Whose object is it?** Here each read parses the file anew, so the caller always gets objects of his own. If you keep the books in memory as well, which is quicker, hand out copies. The student price in `books.js` changes the book it was given. That is allowed, and it must not make the book cheaper for everybody.

## Why two stores

Tests run with the memory store: quick, and nothing to clean up. The real program runs with the file, later with a database, and `books.js` does not change by one letter. At work, people run **the same tests against both stores**, since a memory store that is a little kinder than the real one hides bugs.

A real program would also write to a second file and then rename it, so that a power cut in the middle of a write cannot leave half a file. With two programs on one file the queue is not enough. That is what databases are for.

## Common mistakes

- **`books.find(...)` handed on as it is.** For nobody it gives `undefined`, the route waits for `null`, and the answer is an empty `200`.
- **Every error taken for "no file".**
- **Handing out the list itself.** `list.sort()` in a route changes the very list it was given.

## The whole solution

[[code-tabs]]
