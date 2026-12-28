## The idea

A trip to the database costs time even when the work is small. With 2 milliseconds a trip, 600 updates one after the other are more than a second of pure waiting. And opening a client is dearer than any query: it looks for the servers, opens connections, and often checks a password. So send much in one trip, and open the door once.

## Step by step

**1. Tidy the list first.** `new Map(pairs)` keeps one value for each key, the last one. After that each part is there once, and the counts can be trusted.

**2. One command, many updates.** `updateMany` gives all documents the same change. Here each part has its own price, so `bulkWrite` takes a list of small updates and sends them together. `ordered: false` says that no update has to wait for the one before it, and that one failing does not stop the rest.

**3. Read the result.** `matchedCount` is how many were found, `modifiedCount` how many became different. MongoDB does not count a price that was already right as modified, so the difference is `same`.

**4. Who is unknown?** The result has only numbers. One `$in` over `_id` tells which parts exist.

**5. Keep the promise, not the client.**

```js
let opening;
opening ??= connect();
const client = await opening;
```

There is no `await` between looking and keeping, so the second request finds the promise of the first. With `if (!client) client = await connect()`, everyone who comes while the first is still opening finds nothing, and opens one more.

## At work

Most programs simply make one `MongoClient` in a file of its own and import it everywhere. A client holds a pool of connections (100 at most unless you say so) and shares them among all requests. Close it when the program ends, not after a request. If opening may fail, forget the kept promise then, or every later request gets the same old error.

For a list of a million lines, send pieces of some thousands, so that the whole of it never has to be in memory.

## Common mistakes

- **`Promise.all` over 600 `updateOne`s**: less waiting, the same 600 commands.
- **`upsert: true`** out of habit: a typing mistake in the list becomes a new part.
- **An empty list** given to `bulkWrite`: the driver throws an error.

## The whole solution

[[code-tabs]]
