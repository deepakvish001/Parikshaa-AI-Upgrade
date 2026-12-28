## The idea

When we call another service, it can do four things: answer well, answer badly, say no, or say nothing at all. Our caller must be able to tell these apart. So we **translate** what happened into our own status, and we never wait without an end.

- `502 Bad Gateway`: we asked, and what came back is of no use.
- `504 Gateway Timeout`: we asked, and nothing useful came in time.

Neither is `500`, which says that our own code broke.

## Step by step

**1. A limit on the whole call.** `fetch` has no short limit of its own. Give it a signal:

```js
const answer = await fetch(url, { headers, signal: AbortSignal.timeout(limit) });
```

`fetch` is done when the **headers** are here. The body comes later, in `answer.json()`. The same signal still guards that part, so both lines belong in one `try`.

**2. Which error was it?** When the time is over, the error has the name `TimeoutError`. A broken line or a body that is not JSON gives another error, and that is a `502`.

**3. Do not trust a 200.** Look at the fields before you use them. A page of HTML or a missing `lat` would travel on to our callers.

**4. The number is one part of the path.** Express has already decoded `:no`. `encodeURIComponent` puts it back safely; without it, `1807?x` asks for bus 1807.

**5. Our own words.** The error texts of others are for them, and may hold a key. We log which bus and which status, nothing they wrote.

## Common mistakes

- **No limit.** One slow company, and all our callers wait with it.
- **A timer that is cleared right after `fetch`.** It looks right until the headers come fast and the body does not.
- **Passing on their status.** Their `500` becomes ours, and we look for a fault in the wrong place.
- **Sending on their text**, or logging it. Here the key goes out with it.

At work this check of the fields is often done with `zod`.

## The whole solution

[[code-tabs]]
