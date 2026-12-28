## The idea

A stream cuts where it likes. It counts bytes and knows nothing of letters, so one Hindi letter of three bytes may come half in one piece and half in the next. Neither half is a letter. So **keep the pieces as bytes, join them, and make text once, at the end.**

## Step by step

**1. Read the stream.** `for await (const piece of wire)` gives one Buffer after another and ends when the stream ends. If the stream breaks, the loop throws, so nothing goes on as if all were well. Each piece goes into a list.

**2. Join.** `Buffer.concat(pieces)` makes one Buffer of the whole report. With no pieces it is simply empty.

**3. The hash.** `createHash("sha256").update(bytes).digest("hex")` from `node:crypto` makes 64 hex signs out of any number of bytes; `slice(0, 8)` keeps the short sum that goes over the wire. Change one byte and the sum is quite another. At work compare all 64. You may also call `update` once for each piece inside the loop: the result is the same, and a file of any size can be hashed that way without holding it.

**4. Compare, then read.** Hex means the same in capitals, so bring both sums to small letters. Only a whole report becomes text and lines.

## Common mistakes

- **`text += piece`.** It calls `toString()` on each piece alone, and every cut letter becomes `�`. English reports hide it.
- **A new hash for each piece.** That is the sum of the last seven bytes, not of the report.
- **`split("\n")` alone.** The last `\n` then gives one line too many. Throwing away all empty lines is no cure: some belong to the report.

A sum sent beside the report finds accidents, not cheats: whoever changes the report can change the sum too.

## The whole solution

[[code-tabs]]
