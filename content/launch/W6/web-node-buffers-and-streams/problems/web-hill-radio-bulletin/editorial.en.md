## The idea

A JavaScript string is made of letters; a file, a wire or a radio carries **bytes**, numbers from 0 to 255. UTF-8 is the rule that turns one into the other, and it does not give every letter the same room: `R` takes one byte, `°` two, `₹` and every Hindi sign three, an emoji four. So `length` can never tell how much room a text needs.

## Step by step

**1. Letters.** `text.length` is what the statement asks for. It really counts the 16-bit units in which JavaScript keeps a string. Most letters are one unit, an emoji is two.

**2. Bytes.** `Buffer.byteLength(text, "utf8")` counts the bytes without making them. `Buffer.from(text).length` gives the same number, since the `length` of a Buffer is its bytes.

**3. Does it fit?** Compare bytes with the limit, because the radio's limit is in bytes. "Not more than" is `<=`.

**4. Back to text.** A Buffer is only a row of numbers. `bytes.toString("utf8")` reads it by the same rule and puts the three bytes of `₹` together again.

## Common mistakes

- **`text.length` for the bytes.** With plain English both numbers are equal, so the mistake stays hidden until the first `°`.
- **One letter for each byte.** `String.fromCharCode(...bytes)` makes `Â°` out of `°`: the bytes are right, the rule for reading them is wrong.
- **Returning the Buffer itself.** Inside a template string it turns into text by itself, which hides that it never was a string.

The same difference counts at work wherever a limit is in bytes: a `content-length` header, a database column, an SMS.

## The whole solution

[[code-tabs]]
