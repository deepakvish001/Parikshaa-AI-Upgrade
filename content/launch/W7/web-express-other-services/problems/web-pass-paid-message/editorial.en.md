## The idea

Anybody can send a request to our address, so a webhook asks two questions. **Who wrote this?** The signature answers it: only someone who has the secret can make it. **Did I do this already?** The event's `id` answers that, if we use it with care.

## Step by step

**1. Keep the bytes.** `express.json()` reads the body and gives us an object. `JSON.stringify` of that object is often **not** the same text: spaces go, `30.0` becomes `30`. So take the body raw, on this route alone:

```js
payments.post("/payments/events", express.raw({ type: "*/*" }), handler);
```

`req.body` is now a `Buffer`. Sign that, and only after the check read it with `JSON.parse`.

**2. Compare safely.** `===` may stop at the first wrong letter, and the time it takes tells something about the right signature. `timingSafeEqual` looks at all bytes, but it **throws** when the lengths differ. Compare the lengths first.

**3. The time.** It is part of what was signed, so nobody can put a new time on an old message. Seconds there, milliseconds here: bring them to one unit.

**4. Once.** Keep the **promise** of the work under the event's id, before any `await`:

```js
if (!done.has(id)) done.set(id, addDays(pass, days));
await done.get(id);
```

A second delivery at the same moment finds the promise and waits for the same work. If the work fails, take the id out again, or the pass is paid and the days never come.

## Common mistakes

- **`JSON.stringify(req.body)`.** Works in our own tests, fails with the first sender who writes a space.
- **Marking the id after the work.** Two at once both find nothing, and the days are added twice.
- **Marking it before, and leaving it there after an error.** The next try is answered `200`, and nothing was done.
- **No look at the length.** A short signature gives `500` in place of `401`.

At work the ids live in the database, with a unique index, and are written in the same transaction as the days: then a restart changes nothing.

## The whole solution

[[code-tabs]]
