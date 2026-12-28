## The idea

To rename a field is to break everyone who reads it, unless there is a time when **both names work**. First the new name comes and the old one stays. Then we tell those who still send the old one, and watch who they are. Only when the list is quiet does the old name go.

## Step by step

**1. One truth.** The store knows paise only. `fare` is made while we answer, so the two can never say different things:

```js
const show = ({ route, farePaise }) => ({ route, fare: farePaise / 100, farePaise });
```

**2. Was it sent?** Ask `"fare" in body`, not `if (body.fare)`. A free ride costs `0`, and `0` counts as false.

**3. Rupees to paise.** `19.99 * 100` is `1998.9999999999998` in JavaScript, as in most languages. `Math.round` puts it right, and must come before the two amounts are compared.

**4. Both, and not equal.** Which one did the caller mean? We cannot know, so we do not choose: `400`.

**5. Tell the right ones.** `Deprecation` (RFC 9745) holds a time in seconds with `@` before it; `getTime()` gives milliseconds, so divide by 1000. `Sunset` (RFC 8594) is older and holds an HTTP date, which is just what `toUTCString()` writes. A client can log a warning when it sees them.

**6. Count callers.** A `Set` keeps each name once. We see only those who **send** the old name. Who reads it from an answer we cannot see, and that is why the end needs a date and not only a quiet list.

At work step 2 is often a setting like `STEP`, so that one can go back in a minute if a forgotten app shows up.

## Common mistakes

- **The headers on every answer.** Then those who did change are warned too, and soon nobody reads warnings.
- **`farePaise || fare * 100`.** With `farePaise: 0` it takes the wrong side.
- **Forgetting `Math.round`.** Whole rupees work for weeks, then the first `19.99` fails.
- **Step 2 that quietly ignores `fare`.** The old app hears `200` or an error about another field. Say that the name is gone.

## The whole solution

[[code-tabs]]
