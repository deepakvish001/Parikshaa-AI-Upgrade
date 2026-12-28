## The idea

One Node process runs its JavaScript on one processor. With `node:cluster` the same program runs several times, and the first process hands each new connection to the next one in turn. Every process has **its own memory**: a variable `last` in `counter.js` would exist twice, and both counters would give token 1. So whatever must exist once lives in one place, here in the office, and the others ask for it by messages.

## Step by step

**1. The number, then the wait.** Many questions are open at the same time, and at each `await` another one may run. So take the number before the first `await`:

```js
last += 1;
const line = { token: last, name: question.name, counter };
await writeDown(line);
```

Counting the lines of the book would be too early: a line being written is not in it yet.

**2. A question with an id.** Messages are like letters: nothing ties an answer to its question. A short name is written faster, so answers also overtake each other. The counter gives each question an id, keeps `resolve` in a `Map` under it, and the office sends the id back:

```js
waiting.get(id)?.(value);
```

**3. One listener.** `process.on("message")` stands once, outside the function. One in every call would never go away again.

**4. When a counter falls.** `cluster` gives the event `"exit"`, and `cluster.fork()` opens a new counter. It starts with empty memory, and it does not matter, since the count was never there.

## Common mistakes

- **`process.once("message", resolve)`** in each call. All who wait take the first answer that comes, and two people hold the same token.
- **The first question gets the first answer.** This works until a long name stands before a short one.
- **The count kept in the counter.** With one process in a trial all looks right.

`child_process.fork` gives the same `send` and `"message"` for any other file. If the office itself ends, its count is gone, and with several machines it cannot help at all. At work such a number comes from the database.

## The whole solution

[[code-tabs]]
