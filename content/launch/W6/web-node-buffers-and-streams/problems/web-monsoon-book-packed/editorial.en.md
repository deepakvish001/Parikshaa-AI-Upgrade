## The idea

A **Transform** is a stage in the middle of a line of streams: something goes in, something else comes out. Its `_transform` is called with each piece. The trouble is that a piece is not a line. It is whatever number of bytes the disk or the network had ready. So the stage needs a memory of its own: the **rest** that is not a whole line yet.

## Step by step

**1. Bytes to letters.** A `StringDecoder` gives the letters that are whole and keeps the bytes of a cut one until the next piece.

**2. Keep the tail.** After `split("\n")` the last part has no line end yet. Take it off and put it before the next piece:

```js
const lines = (this.#rest + this.#decoder.write(piece)).split("\n");
this.#rest = lines.pop();
```

If the piece ended exactly with `\n`, the rest is `""`, and that is right too.

**3. One in, any number out.** Call `this.push()` for each line, or not at all, and then `done()`. That asks for the next piece.

**4. `_flush`.** It is called once, when nothing more comes in and before the stream ends. Here the last line goes out.

**5. Pack on the way.** Gzip is a Transform like yours, so it is one more stage. `pipeline` from `node:stream/promises` joins the stages, waits until the file is written, and carries the error of any stage to you.

## Common mistakes

- **No `_flush`.** Everything works until a book comes without a last `\n`.
- **`piece.toString()`.** A Hindi letter has 3 bytes; cut in two, it turns into `�`.
- **`pipe` after `pipe`.** `pipe` passes on data, not errors: a missing book ends the program. And `pack` is over before the file is.

## The whole solution

[[code-tabs]]
