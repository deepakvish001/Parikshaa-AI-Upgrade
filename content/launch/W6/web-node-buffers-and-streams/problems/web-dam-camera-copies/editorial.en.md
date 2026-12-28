## The idea

`source.pipe(file)` carries **data**. It does not carry failure. When the camera's line breaks, the source says so with its own `error` event. If nobody listens to that event, the program ends. If somebody does, the file still knows nothing: it stays open and waits for a next piece that never comes, so `finish` never comes either.

`pipeline` joins the same streams and also looks after them. Whichever one fails, it closes **all** of them and gives you that error.

## Step by step

**1. Write beside, not over.** The picture goes to `<name>.part`. As long as it is not complete, nothing carries the real name.

**2. Join the streams.**

```js
await pipeline(source, createWriteStream(part));
```

With `node:stream/promises` this is a promise. It is fulfilled when the last byte is written.

**3. Give it its name.** `rename` inside one disk is a single step. Whoever looks into the folder sees the old picture or the new one, never a half.

**4. Clean up and pass on.** In `catch`, remove the `.part` with `force: true`, because it may not exist at all. Then `throw error`: the caller must know, and must get the first cause, not a new text.

## Common mistakes

- **`pipe` and waiting for `finish`.** It works on every good day.
- **`pipeline` without `catch`.** It closes streams, but it deletes no files.
- **Deleting `name` as well.** That may be yesterday's good picture.
- **Opening the file before the `pipeline`.** If that fails, nobody closes the camera's stream. Inside the `pipeline` an error of the file is looked after too.

## The whole solution

[[code-tabs]]
