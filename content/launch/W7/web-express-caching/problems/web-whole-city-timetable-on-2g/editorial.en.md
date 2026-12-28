## The idea

A timetable says the same words again and again. gzip writes a repeated piece once and then points back to it, so the text shrinks to a small part of its size. But packing costs work and does not always help, and not every caller can unpack. So most of the function is about when **not** to do it.

## Step by step

**1. Questions about the answer.** Is it a text, and is it big enough? A PNG or JPG is packed inside already, and a tiny answer can even grow. `Buffer.byteLength(body)` counts bytes for a text and for a Buffer; `body.length` would count the letters of a text.

**2. `Vary`.** From here on, two callers can get different bytes from one address. Say so before you look at the caller:

```js
res.vary("Accept-Encoding");
if (!req.acceptsEncodings("gzip")) return res.send(body);
```

`acceptsEncodings` reads the whole header, with its `q` values.

**3. Pack and send.**

```js
res.set("Content-Encoding", "gzip").send(await pack(body));
```

`pack` is `gzip` from `node:zlib` made into a promise. It works beside the main thread; `gzipSync` would make every other caller wait. `res.send` gets a Buffer and sets `Content-Length` from it.

## Common mistakes

- **`Vary` only on the packed answer.** A cache that saw the plain one first gives it to all, and the saving is gone.
- **`includes("gzip")`.** It also finds `gzip;q=0`, which is a clear no.
- **Leaving out all of `image/`.** An SVG is a text, and shrinks like one.
- **`Content-Length` of the text.** The caller waits for bytes that never come, and the answer counts as broken. Piping `createGzip()` into `res` is right for a body too big for memory, but it sends no `Content-Length` at all, and the phone cannot show how much is left.

**What not to pack:** an answer that holds a secret beside words the caller chose. By watching the size, an attacker can guess the secret letter by letter; the attack is called BREACH.

At work this is done by the `compression` package, or by the server that stands in front, such as nginx.

## The whole solution

[[code-tabs]]
