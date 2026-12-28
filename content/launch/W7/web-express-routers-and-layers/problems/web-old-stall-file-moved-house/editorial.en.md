## The idea

Moving code is one job, making it better is another. Do them on different days. While you move, the only question is "does every caller get what he got yesterday?", and it has a clear answer only if nothing is improved on the way.

The second half is about files that need each other. Books must say who holds them, holds must look up books. If `books.js` imports `holds.js` and `holds.js` imports `books.js`, there is a circle, and whether it stands depends on **who is imported first**.

## Step by step

**1. Read before you move.** Write down what looks odd: `/ping` stands above the header, so it has none. `/books/free` stands above `/books/:id`. `parseInt` lets `/books/3-malgudi-days` through. A new book answers `200`, a new hold `202`. Books say `{"error"}`, holds say `{"message", "code"}`. Each of these is an answer that somebody may rely on.

**2. What belongs to the whole stall stays in `app.js`,** in the old order: `/ping`, the header, the JSON parser, the two routers, the last 404, the error handler. The header comes before the parser, so even a broken body is answered with it.

**3. See why the circle falls.** Say a program imports `books.js` first. Node sees that it needs `holds.js` and runs that one **first**. This line runs at once:

```js
const kept = start.holds.map((hold) => ({ ...hold, title: findBook(hold.bookId).title }));
```

`findBook` is a function declaration and can be called already. But it reads `shelf`, a `const` in `books.js`, and not one line of `books.js` has run yet: `Cannot access 'shelf' before initialization`. Import `holds.js` first and all is well, which is worse: it works until somebody sorts the imports.

**4. Break the circle.** What both need goes into a third file that imports neither. Here `register.js` holds the shelf, the holds, `findBook` and `holderOf`. `books.js` and `holds.js` each import it and hand on the function that callers expect of them: `export { findBook };`. Now all arrows point one way, and any order works.

## Other ways out

A circle does no harm if nothing is used while the files load: functions that call each other later, during a request, are fine. So you can also do the work of the start inside a function, at first use. It works, but the next line that somebody adds at the top of a file can break it again. A third file removes the cause.

At work, before such a move, people record the answers of the old program to many requests and compare them with those of the new one. Then they move one part at a time, and every step can go live alone.

## Common mistakes

- **Each file reads `stall.json` for itself.** The circle is gone, and so is the truth: a book added today cannot be held, since the holds have a shelf of their own.
- **One shape for all errors.** A good wish for next week, with word to the callers.
- **Swapping two imports until it starts.** The fault is still there and waits for the next file.

## The whole solution

[[code-tabs]]
