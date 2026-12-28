## The idea

The programs you wrote until now did their work and ended. A server does its work **each time someone asks**. You give `createServer` a function; Node keeps it and calls it once for every request. So the function is not "the program", it is "one answer".

## Step by step

**1. The status.** The first thing the caller reads is a number. `200` means that all went well, `404` that there is nothing at this address. A browser may show the same text for both, but another program, or a search engine, believes the number.

**2. The type.** Only bytes travel over the line. The caller has to be told what they are:

```js
res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
```

`text/plain` says "show this as it is". `charset=utf-8` says how bytes become letters. The sign ₹ is three bytes in UTF-8. A browser that is not told so may guess an older table and show three odd signs in its place.

**3. The end.** `res.end(notice)` sends the text and says "that was all". Without it the caller waits and waits, although your function is long over.

**4. The port.** Many servers can run on one machine, each on its own port. Which one is free is known to the machine and not to you, so it is read from `process.env.PORT`.

The function never looks at `req`. That is why every address gets the same answer.

## Common mistakes

- **Leaving out the charset.** It looks right as long as the notice is in English. The first ₹ or Hindi word shows the fault.
- **Closing the server after the answer.** Then the first visitor reads the notice, and the second finds nobody there.
- **Copying the words into `server.js`.** The librarian changes `notice.js`, and the door still shows the old notice.

## The whole solution

[[code-tabs]]
