## The idea

Each method makes a promise, and programs that have never seen your API rely on it:

| Method | Promise |
|---|---|
| `GET` | Only looks. Anyone may open it at any time: a search robot, a browser that loads a link early |
| `PUT` | "Let this stand at this address." Once or five times, the end is the same |
| `DELETE` | "Let nothing stand here." Again, once or five times, nothing stands there |
| `POST` | Promises nothing. Sent twice, it may make two |

So a caller on a poor line may simply send a `PUT` again when no answer came. After a `POST` they would have to ask first.

## Step by step

**1. A place for each plate.** The caller chooses the plate, so the address is known before the stall exists. A `Map` from plate to stall fits well: one plate can never stand in it twice.

**2. `PUT` puts a whole thing.** Build the new stall from the address and the body alone. Do not look at the old one:

```js
const { owner, food, phone = null, tables = 0 } = req.body;
const stall = { plate, owner, food, phone, tables };
```

A field that was left out goes back to its start. Changing only the fields that are sent is the work of another method, `PATCH`.

**3. `201` or `200`.** Ask whether the plate is there **before** you set it. Afterwards it always is.

**4. `DELETE`.** `Map.delete` removes the stall and says whether there was one, so one line does both. `204` means "done, and there is nothing to read", so it ends with `.end()`. The second `DELETE` gets `404`. That does not break the promise: it speaks of what is left on the server, not of the status.

**5. Nothing in `GET`.** The counter `visits` goes, and so does the address `/remove`. A change needs a method that says so.

## Common mistakes

- **`{ ...old, ...req.body }` in a `PUT`.** The old phone number stays although the new stall has none.
- **`{ plate, ...req.body }`.** A `plate` in the body wins over the one in the address, and the stall is kept under one name and shown under another.
- **Only marking a stall as removed.** Then every other route must remember the mark. Forget it in one, and a stall that is made again gets `200`.
- **`200` with "Stall removed"** where `204` was agreed. The caller then has a body to read that tells nothing.

## The whole solution

[[code-tabs]]
