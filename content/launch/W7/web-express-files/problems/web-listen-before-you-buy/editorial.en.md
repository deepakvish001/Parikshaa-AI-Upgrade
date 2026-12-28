## The idea

A player that jumps does not want the file, it wants a piece of it. HTTP has a small language for that: the caller asks with `Range`, and the server says with `206` and `Content-Range` which piece it really gives. The work is to turn a text into **two numbers, both counted in**, and to do it before anything is sent.

## Step by step

**1. Three outcomes.** One function takes the header and the size and gives a part, `"none"`, or `undefined` for a form it does not know. The route then has only to answer. A server may always ignore a `Range`, so an odd header is no error: the whole recording with `200` is a right answer to it.

**2. Read the header as text first.** `/^bytes=(\d*)-(\d*)$/` lets both sides be empty. Compare with `""` and not with a truthy test, or the byte `0` is taken for "nothing written".

- No first number: count back from the end. `Math.min(count, size)` keeps it from going below 0.
- No last number: the last byte is `size - 1`.
- A last number past the end is brought down. A **first** number past the end is a 416, and `bytes */250` tells the player how long the recording really is.

**3. Count both ends.** From 0 to 99 are 100 bytes, so the length is `to - from + 1`. If `Content-Length` is one too small, the player loses the last byte; one too large, and it waits for a byte that never comes.

**4. Send piece by piece.** `pipeline(read(id, from, to), res)` takes a piece only when there is room for it, and it stops reading when the buyer closes the page. For players this happens all the time.

**5. The two quiet cases.** `HEAD` is answered from the size alone. An empty recording has no last byte, `size - 1` is `-1`, so it must be done before `read` is called.

## Common mistakes

- **`if (!size)` for a recording that is not there.** An empty one has the size 0 and is there.
- **Reading everything and cutting out a slice.** The answer looks perfect. With an audio book of 300 MB, each jump reads 300 MB.
- **`Number(first) || 0`** and friends, which mix up "0" and "not written".
- **Trusting `req.range(size)` alone.** Express has this helper, and it is a good start. But it reads `bytes=20-10` as "nothing there", and it may give several parts.

At work, `res.sendFile` and storages such as S3 do all of this for files. You write it yourself when the bytes come from somewhere else, as here: from pieces, a database, or an encrypted file.

## The whole solution

[[code-tabs]]
