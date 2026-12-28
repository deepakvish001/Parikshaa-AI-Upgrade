## The idea

A log is read by someone in a hurry, with one question: what happened to **this** request? So every line must be easy to search, and every line must say whose it is. JSON gives the first, the request's id gives the second.

## Step by step

**1. A logger that remembers.** The id is known at the door, but the lines are written far inside. Do not pass the id to each call. Make a small logger for each request, and it adds the id by itself:

```js
req.log = createLogger({ requestId });
```

`shelf.js` is handed `req.log` in place of `console`. It never learns that there is an id. Two requests have two loggers, so nothing can mix.

**2. The id comes from outside, so test it.** `/^[A-Za-z0-9-]{1,40}$/` lets through what a caller may send. Anything else could fill the log with rubbish, so make a `randomUUID()`. Give the id back in the header: the customer can now read it out on the phone.

**3. The line at the end.** Status and time are known only when the answer is done, so wait for `finish`. This middleware stands **before** `express.json()`. Otherwise a broken body is answered without a line.

**4. Hide by name, at any depth.** `JSON.stringify` calls its second argument for every field, also inside other objects:

```js
const hideSecrets = (name, value) => (SECRETS.includes(name) ? "[hidden]" : value);
```

One place does it for all, also for the files you did not write.

**5. The address is data too.** The slip's address has the token after the `?`. `req.path` leaves it out, `req.originalUrl` does not.

## Common mistakes

- **The id in a variable of the module.** It works until two people press a button at once.
- **Logging `req.body`** to find a bug, and leaving it there.
- **`warn` for everything.** A 404 is the caller's mistake, a 500 is ours. Only the second should wake somebody.

`AsyncLocalStorage` from `node:async_hooks` can carry the id without handing a logger over. At work, `pino` does most of this file.

## The whole solution

[[code-tabs]]
