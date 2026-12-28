## The idea

`express.json()` meets each body before your route does, and it already knows all three faults. It only tells you in two ways:

- **Another type:** it does not touch the body and lets the request go on. `req.body` is then `undefined`.
- **Too large or broken:** it stops, and Express jumps over your routes to the function with four parameters.

So you need no code that measures or reads. You turn what `express.json()` says into an answer the office can use.

## Step by step

**1. The limit.** `express.json({ limit: 2048 })` counts the bytes as they arrive. Without it the limit is 100 kB.

**2. The type.** In the `POST` route, `undefined` means that nobody read the body: `415`. This comes first by itself, since a body of another type is never measured or read.

**3. The two errors.** `err.type` is a fixed word: `"entity.too.large"` or `"entity.parse.failed"`. Answer `413` or `400`, and leave the `500` for all the rest.

## Common mistakes

- **Comparing the header with `===`.** `application/json; charset=utf-8` is JSON, and many programs send it.
- **Reading every type, then asking for it.** A large text now gets `413`, and the office makes it shorter for nothing.
- **`JSON.stringify(req.body).length`** counts letters, not bytes, and forgets the spaces. The large body has been read by then, too.
- **Three parameters in the last function.** Express then takes it for an ordinary one, and errors pass it by.

## The whole solution

[[code-tabs]]
