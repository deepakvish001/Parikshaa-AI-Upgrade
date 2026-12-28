## The idea

The bytes are the file. Base64 and hex are only two ways to **write bytes as text**: base64 is short and travels well inside JSON, hex shows each byte as two signs and is good for reading. A `Buffer` stands in the middle: any of them goes in, any of them comes out.

```js
Buffer.from(data, "base64").toString("hex")
```

Many formats begin with fixed bytes, a mark that says what the file is. A name can be changed by anyone; the mark comes from the program that made the file.

## Step by step

**1. Decode first.** `Buffer.from(photo.data, "base64")` gives the file. Its `length` is the size. The base64 text is about a third longer, because it writes three bytes as four signs.

**2. Take the beginning in hex.** `bytes.toString("hex", 0, 8)` gives the first 8 bytes, the longest mark. Shorter files simply give less, with no error.

**3. Compare.** The marks stand in a list, and `startsWith` finds the one that fits. A PNG cut off after four bytes does not begin with all eight, so it is `unknown`, and so is an empty file.

**4. The way back.** `Buffer.from(text, "utf8").toString("base64")`: letters to bytes, bytes to base64.

## Common mistakes

- **Looking for the mark anywhere** with `includes`. `1f8b` may stand in the middle of any photo.
- **Decoding to utf8 to compare.** `ff` and `89` are no letters in UTF-8; they turn into `�` and are lost.
- **`btoa` for the caption.** It knows only letters up to code 255 and throws at the first Hindi one.

A right mark does not prove a file safe or whole. It only says what to try to open it as.

## The whole solution

[[code-tabs]]
