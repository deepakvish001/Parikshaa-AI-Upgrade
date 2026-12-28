## The idea

There are two halves here: send many documents with one call, and give back what you opened.

A client is a set of open lines to the database server. Node does not end a program while a line is open, because something could still arrive on it. So a script that forgets to close its client does all its work, prints its answer, and then just sits there.

## Step by step

**1. The empty van first.** `insertMany([])` is an error, so answer `0` before anything is opened.

**2. Open, then `try`.** Everything that may go wrong lies inside `try`. The closing lies in `finally`, which runs after a `return` and also after an error:

```js
const client = new MongoClient(process.env.MONGO_URL);
try {
  // work
} finally {
  await client.close();
}
```

**3. One call for all.** `insertMany(items)` sends the list in one message. A loop with `await insertOne(item)` gives the same documents, but it goes to the server and back once for each item. With 500 items that is 500 trips.

**4. Let the error pass.** There is no `catch`. `finally` closes the client, and then the error goes on to `run.js`, which knows what to say.

## Common mistakes

- **Closing only at the end of the good way.** When an `_id` is refused, the line with `close()` is never reached, and the program hangs exactly on the bad day.
- **Catching the error and returning `0`.** Two items may already be in, and the shop is told that all is well with none.
- **`items.forEach(async …)`.** `forEach` waits for nobody, so the client is closed while the items are still on their way.

## The whole solution

[[code-tabs]]
