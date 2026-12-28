## The idea

A file is run once, however many times it is imported. So a `const sales = []` at the top of `stall.js` is **one list for the whole program**. Inside a function it is made anew at every call, and the routes written in that call remember it. That is all a "function that makes the app" is: move what a stall remembers into the function, and take in through its parameters what the stall needs from outside.

## Step by step

**1. State goes inside.** `shelf`, `sales`, `lastId` and the Express app itself are made in `makeStall`. If the app stays outside, both stalls put their routes on the same app, and the first route wins: Meena's customers read Ravi's name.

**2. The list is copied, and the books in it too.**

```js
const shelf = books.map((book) => ({ ...book }));
```

`[...books]` gives a new list that holds the **same objects**. A book added by Ravi stays with him, so all looks well. But `book.soldOn = ...` writes on the one book that both stalls hold, and it is gone from Meena's table as well.

**3. Functions are handed in, not their results.** `today` is a function because a server lives for weeks. Call it when the sale is made. A `const day = today()` at the top of `makeStall` is the day on which the stall opened, for ever.

**4. `tell` in place of `console.log`.** The stall says what happened; where the line goes, to a list, a log or a phone, is decided by the one who makes the stall.

## Why hand things in

The old file fetched all it needed: it read `box.json`, asked the clock, wrote to the console. Such code can be tested only on the right day, with the right file. Now a test says `today: () => "2026-03-08"` and knows the answer, and ten tests can each have a fresh stall in one process.

At work this is called dependency injection. It needs no library: a function with parameters does it. The usual form is `makeApp({ db, clock, mailer })`, called once in `server.js` with the real parts and in each test with small false ones.

## Common mistakes

- **One small thing left at the top of the file**, a counter or a list. Each stall alone looks right; only the two together are wrong.
- **Copying one level only.** `[...list]` and `{ ...object }` copy the outer thing and share everything within.
- **Changing what was handed in.** The caller did not expect it and will search for the fault in his own code.

## The whole solution

[[code-tabs]]
