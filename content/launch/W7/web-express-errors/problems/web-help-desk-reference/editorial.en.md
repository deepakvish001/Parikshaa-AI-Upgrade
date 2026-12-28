## The idea

One error has **two readers**. The caller needs to know that something broke, and what to say when they ask for help. We need everything: where, why, and what was under it. The reference joins the two. It means nothing to a stranger, and it leads us to the exact lines in the log.

## Step by step

**1. Refusals leave first.** "There is no water point 9" was written for the caller, and nothing is broken. So it is answered and not logged. A log full of typing mistakes hides the one real fault. The parser's `400` for broken JSON takes the same way out, because it has a `status` too.

**2. One reference for each fault.** `randomUUID()` from `node:crypto` needs no counter and no memory, so a restart cannot bring an old one back. Make it once, and use the same variable in both places.

**3. The whole error into the log.**

```js
console.error("[%s] %s %s", ref, req.method, req.originalUrl, err);
```

Here `err` is an argument of its own, so Node prints it whole: message, stack, and `[cause]` under it. "Could not save the complaint" tells us where. The cause, a full disk, tells us why. A text or a plain object is printed as it is.

**4. Almost nothing for the caller.** A stack shows our folders and packages. For an attacker that is a map.

**5. What can be thrown.** Anything. When a route's promise is rejected with `null`, Express 5 passes on an `Error` with the message `Rejected promise`, so `err.status` is safe there. A text has no `status` either, and falls through to the `500`.

## Common mistakes

- **`err.stack` in the log.** It holds the message, but not the cause. For a text it is `undefined`.
- **`JSON.stringify(err)`** gives `{}`: message and stack are not enumerable.
- **`${err}` inside a text.** Only the name and the message are left, and a plain object becomes `[object Object]`.
- **The address in the first argument.** `console.error` reads `%c` and `%s` there as commands. An address such as `/x?p=caf%c3%a9` then swallows the error. With `%s` for the address, as above, this cannot happen.
- **Details "only in development".** One forgotten setting, and everybody sees them. On Express's own error page it is `NODE_ENV` that decides this.

At work a logger such as `pino` writes each entry as one line of JSON, and a service such as Sentry collects them. The reference stays.

## The whole solution

[[code-tabs]]
