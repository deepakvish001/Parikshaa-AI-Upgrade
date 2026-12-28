## The idea

The routes should never see a bad request. So the checking moves to one place in front of them: a middleware that is told the rules and hands over clean data. There are two questions. What does the middleware do for **any** set of rules? And how do the rules for a new official and for a change stay the same, though a gap means something different in each?

## Step by step

**1. A function that makes a middleware.** `validate(schemas)` runs once for each route, at the start. The function it returns runs for every request, so `valid` and `errors` are made **inside** that one. A list made outside would be shared by all callers.

**2. Collect, then answer.** Go over the parts that have a schema. Clean data goes into `valid`, faults go into `errors`:

```js
errors.push(...sent.error.issues.map((issue) => ({ at: [part, ...issue.path].join("."), message: issue.message })));
```

An empty path gives `body` alone, just as the statement asks. Answer only after the last part.

**3. Why `req.valid`?** In Express 5 `req.query` has only a getter: `req.query = …` throws in a module. A place of our own also tells the reader that this data has been checked.

**4. One set of field rules, two shapes.** `fields` says what each field may be and holds no default. `newOfficial` adds the defaults. `officialChange` is `z.object(fields).partial()`: every field may be missing, and a missing one stays missing.

The short way, `newOfficial.partial()`, is a trap. `partial` does **not** take the defaults out. `{"phone": "9000000009"}` comes back with `role: "helper"` and `active: true` in it, and the umpire is a helper.

**5. A change needs something to change.** The `refine` counts the keys. It sees the data after unknown fields were dropped, so `{"shift": "morning"}` is empty too.

**6. Texts from the address.** `Flag` allows two words and turns them into true and false. The id is looked at as text first (`/^[1-9]\d*$/`) and only then made a number.

## Common mistakes

- **`z.coerce.boolean()` for a query.** It works like `Boolean("false")`, and that is `true`.
- **`z.coerce.number()` for an id.** `1e0` becomes 1, and somebody changes official 1.
- **Taking `null` for "not sent".** `{"phone": null}` is a wish: remove the number.
- **`return` at the first bad part.** The caller mends one thing and is sent back for the next.

## The whole solution

[[code-tabs]]
