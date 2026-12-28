## The idea

Everything a phone says **about** a file can be wrong or made up: its name, its type, its length. Only the bytes are facts. So count the bytes yourself, look at the first ones, make the name yourself, and write to the disk **last**, when nothing can be refused any more.

## Step by step

**1. Read, with a top.** `express.raw` collects a body into a `Buffer`, but by default only when the header says `application/octet-stream`. We want every body, and never more than the limit:

```js
express.raw({ type: () => true, limit: LIMIT })
```

It looks at the told length first, and it also counts while the bytes come in. A chunked request tells no length, so the counting is what saves us. Past the limit it stops with an error of the type `entity.too.large`; a function with four parameters turns that into a 413.

**2. The kind.** Most file formats begin with a fixed mark. `latin1` makes one letter of each byte, so the first twelve can be compared as text. For WebP both halves matter: `RIFF` alone is also how a `.wav` sound begins.

With an empty request `req.body` may be `undefined`, so `?? Buffer.alloc(0)` lets it fall into the 415 like all else.

**3. The name.** `randomUUID()` needs no memory and no look at the folder. A counter in a variable begins at 1 again after a restart and writes over an older cover. The ending comes from the kind we found, so the type is still known tomorrow.

**4. Giving it back.** `sendFile` with `root` refuses to leave the folder and sets the type from the ending. `nosniff` tells the browser to believe that type and not to guess: a "GIF" can hold HTML further on.

## Common mistakes

- **Testing only `Content-Length`.** The honest phones are stopped, the others are not.
- **Writing first and testing after.** Each refused file stays on the disk, until it is full.
- **`limit: "1kb"`** when the rule says 1000 bytes: that is 1024.

At work, covers mostly go straight to a storage such as S3 with a signed address, and a library knows hundreds of first bytes. Pictures are often drawn anew by the server too, which throws away all that was hidden in them.

## The whole solution

[[code-tabs]]
