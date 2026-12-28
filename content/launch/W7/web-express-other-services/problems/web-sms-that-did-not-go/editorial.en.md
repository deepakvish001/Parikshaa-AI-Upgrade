## The idea

Trying again is a medicine: right for some illnesses, harmful for others. Three questions decide it.

1. **Can the next try end better?** A busy company (`429`, `503`) or a broken line: yes. A bad number (`400`) stays bad.
2. **Is it safe to do twice?** When the line breaks we do not know if the SMS went out. A `GET` may simply be asked again. A `POST` may not, unless the other side can see that it is the same one. That is the work of the key.
3. **When do we stop, and how long do we wait?** A busy service gets worse if everybody knocks at once. So the pauses grow, and there is a last try.

## Step by step

**1. One key for each reminder**, made before the loop:

```js
const key = randomUUID();
```

Inside the loop every try would look like a new reminder.

**2. A loop of three.** A `201` ends it, and so does every status that is not worth another try. Only what is left goes on to the pause.

**3. A broken line is an error of `fetch`**, not a status. Catch it around the call alone, and treat it like a busy company without a `Retry-After`.

**4. The pause.** The company's own wish comes first, but with a top, or one header could hold our caller for an hour:

```js
const ms = asked ? Math.min(Number(asked) * 1000, 5000) : 200 * tries;
```

`Retry-After` is in **seconds**, `pause` in milliseconds.

## Common mistakes

- **Trying again whatever the status.** Three times the same wrong number, and a later answer for the caller.
- **A new key for each try.** All tests with a busy company pass. Then a line breaks after the SMS went out, and the owner gets it twice.
- **The number or the text as the key.** Then the reminder of next month is never sent.
- **A pause after the last try.** The caller waits for nothing.

At work a little chance is added to each pause, so that a thousand callers do not come back in the same second.

## The whole solution

[[code-tabs]]
