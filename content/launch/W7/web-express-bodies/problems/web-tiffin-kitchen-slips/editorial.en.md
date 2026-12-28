## The idea

A body arrives as bytes. Which reader you choose decides what your route gets:

| Reader | `req.body` |
|---|---|
| `express.json()` | the value that the JSON stands for |
| `express.text()` | one text |
| `express.raw()` | a `Buffer`: the bytes, untouched |

Each reader looks at the `Content-Type` and takes only its own kind. So several can stand one after another, and a body goes to the one that fits.

## Step by step

**1. The slips.** `express.text()` takes `text/plain` by itself.

**2. Add up the lines.** Split at `\n`, skip what is empty after `trim`, and cut the rest at the colon. `trim` removes a `\r` as well. `totals[area] ?? 0` begins a new area at 0.

**3. The photos.** `express.raw` must be told the type, else it waits for `application/octet-stream`. It also needs a `limit`: every reader stops at 100 kB unless you say more, and answers `413`. Photos from a phone are larger.

**4. Send the photo back.** The `length` of a `Buffer` counts bytes. `res.type("image/png")` tells the browser that it is a picture. Without it Express says only "some bytes".

## Common mistakes

- **Reading a photo as text.** A text cannot hold every byte. What is not a letter gets replaced or lost, and the picture is broken.
- **Counting the letters of a text.** `₹` is one letter and 3 bytes.
- **Asking `line === ""`.** With `\r\n` an empty line still holds `\r`, and becomes an area without a name.

## The whole solution

[[code-tabs]]

A web page often sends a photo together with other fields, as `multipart/form-data`. For that people at work use a package such as `multer`.
