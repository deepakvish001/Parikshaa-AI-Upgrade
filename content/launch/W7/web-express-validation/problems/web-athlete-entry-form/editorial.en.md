## The idea

Never save what a caller sends before you have looked at it. With `zod` you write **one description** of a right entry, a schema, and hold each body against it. Two things were wrong in the starter: the schema was too loose, and a wrong entry ended in an error page.

## Step by step

**1. Say the whole rule in the schema.** `z.number()` alone takes 200, -3 and 12.5. `z.string()` alone takes an empty name and any category.

```js
const Entry = z.object({
  name: z.string().min(1),
  age: z.number().int().min(8).max(18),
  category: z.enum(["run", "jump", "throw"]),
});
```

`min` and `max` include their own number, so 8 and 18 pass. `z.enum` takes only these words, letter for letter: `Run` is refused. `z.number()` does not turn a text into a number, so `"12"` is refused without any more work.

**2. Ask, do not throw.** `parse` gives the data or **throws**. Nobody caught that error here, so Express answered with `500`, which says "the server is broken". But the server is fine; the entry is wrong. `safeParse` never throws for wrong data. It gives an object:

```js
const sent = Entry.safeParse(req.body);
if (!sent.success) return res.status(400).json({ error: "…" });
```

When `success` is `true`, the checked entry is in `sent.data`. When it is `false`, the reasons are in `sent.error`.

**3. Only then save.** `push` stands after the check, so a wrong entry never reaches the list.

**No body?** Then `req.body` is `undefined` in Express 5. The schema wants an object, so `safeParse(undefined)` simply says no. If you check by hand, look at `req.body` itself before you read `req.body.name`.

## Common mistakes

- **No `return` after the 400.** The function goes on, and the wrong entry is saved after all.
- **`z.coerce.number()` for a JSON body.** It turns `"12"` into 12. JSON has numbers of its own, so ask for one.
- **Forgetting `int()`.** 12.5 lies between 8 and 18 too.
- **Saving first, checking later.** The caller reads 400, but the entry is in the list.

`parse` is not bad. Many teams use it and turn its error into a 400 in one error handler for all routes.

## The whole solution

[[code-tabs]]
