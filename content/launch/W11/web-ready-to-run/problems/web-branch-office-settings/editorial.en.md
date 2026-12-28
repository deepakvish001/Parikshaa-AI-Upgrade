## The idea

Everything in the environment is **text**, or is not there at all. The rest of the program wants numbers and yes or no. So one function stands at the door: it reads all the settings once, turns them into real values, and lets nothing wrong past. A server that refuses to start is seen in a minute. A server that starts with a wrong setting is seen by a customer.

## Step by step

**1. Is it given?** Absent, empty and only spaces are the same thing here:

```js
const text = env[name]?.trim() ?? "";
```

If the text is empty, take the default, or note a fault when there is none.

**2. Look at the text, then change it.** `Number("")` is 0, `Number.parseInt("12abc", 10)` is 12, and `Boolean("false")` is `true`. So ask first whether the text has the right form:

```js
/^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= 20
```

For yes or no, compare: `text === "true"`.

**3. Collect the faults.** Push each one into a list. Only after the last setting, print the list with `console.error` and call `process.exit(1)`. `office.js` has not opened anything yet, so there is nothing to tidy up.

**4. Name the rule, not the value.** What is printed at the start lands in a log that many people read. A key with one letter missing is still nearly the key.

## The file that others copy

At work the real settings of your machine live in `.env`, and `.gitignore` holds the line `.env`. Beside it, `.env.example` **is** committed: every name, a harmless value, an empty place for the secret. A key that was committed once stays in Git's history, so it has to be replaced, not only deleted. Node 22 reads such a file by itself: `node --env-file=.env office.js`.

## Common mistakes

- **Stopping at the first fault.** The branch mends one line, starts again, and meets the next one.
- **`Number(env.COUNTERS) || 4`.** `0` and `many` quietly become 4.
- **Reading `process.env` all over the code.** Then nobody can say which settings the program needs.

At work people often write such rules with `zod`.

## The whole solution

[[code-tabs]]
