## The idea

`PUT` says "this is the whole thing now". `PATCH` says "change only this". So a missing field means something different in each: in `PUT` there is no value for it, in `PATCH` the old value stays.

A field left out is `undefined` in JavaScript. A field sent as `null` is `null`. You need a tool that tells the two apart, and a default in `{ }` does: it is used for `undefined` only.

## Step by step

**1. PUT.** Only the note has a default, `null`. A missing `rotis` stays `undefined`, and `fits` refuses it.

**2. PATCH.** The defaults come from the plan as it is:

```js
const { rotis = plan.rotis, rice = plan.rice, note = plan.note } = req.body;
```

`0`, `false` and `null` were sent, so they win over the old values.

**3. First check, then write.** Look at all three values together, and touch the plan only when all are good. The three names are also the only ones you take, so an `id` in the body goes nowhere.

## Common mistakes

- **`req.body.note ?? plan.note`** takes `null` for "nothing sent". The customer empties the note, and it comes back.
- **`req.body.rotis || plan.rotis`** loses `0` as well.
- **Writing field by field.** With `{"rotis": 1, "rice": null}` the rotis are changed before the rice is refused. The answer says `400`, yet the plan is another one.
- **`{ ...plan, ...req.body }`** takes the `id` too.

## The whole solution

[[code-tabs]]
