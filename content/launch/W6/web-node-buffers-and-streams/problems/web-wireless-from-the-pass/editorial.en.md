## The idea

Joining all pieces first gives right letters, but only after the last piece. Turning each piece into text alone is quick, but breaks every letter that was cut. The way between: **give out what is whole, keep the one to three bytes that are not, and put them before the next piece.** Node has this memory ready made: `StringDecoder`.

## Step by step

**1. A generator is a stage.** `pipeline(source, stage, sink)` accepts an async generator function in the middle. It is called with the pieces of the stage before it, and what it yields goes to the next one. Nobody pushes: the next piece is asked for only when the `for await` loop comes round again, so a slow screen slows the sender by itself.

**2. Decode with a memory.** `decoder.write(piece)` returns the whole letters and holds back the bytes of a cut one. UTF-8 makes this possible: a letter's first byte says how many bytes it has, two, three or four.

**3. The end.** After the loop `decoder.end()` tells what is still held. If a letter was cut off, it gives one `�`, so that the reader sees that something is missing.

**4. One decoder for each call.** It is made inside the function, because its memory belongs to one report.

`new TextDecoder()` with `decode(piece, { stream: true })` does the same, in the browser too.

## Common mistakes

- **Collecting everything.** The text is right, but it comes when the storm is over. With a very long report the memory runs full as well.
- **A decoder at the top of the file.** Two reports at once then share the held bytes.
- **Forgetting the end.** The cut letter vanishes, and the report looks whole.
- **Holding only the last byte.** A Hindi letter may lack one byte or two, an emoji up to three.

## The whole solution

[[code-tabs]]
