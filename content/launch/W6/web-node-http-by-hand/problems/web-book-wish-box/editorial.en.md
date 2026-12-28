## The idea

When your function is called, only the head of the request is there: method, address, headers. The body is still on its way, in pieces, and nobody promises where the cuts are. So you collect it yourself, and three things can go wrong: it is **too long**, it is **not JSON**, or it is JSON and **not what you asked for**.

## Step by step

**1. Bytes first, text last.** A letter of Hindi is three bytes. If a piece ends inside a letter, `text += piece` turns both halves into the sign �, and nothing brings the letter back. So the pieces stay bytes until the last one is there:

```js
return Buffer.concat(pieces).toString("utf8");
```

On a fast line a small body mostly comes in one piece. The fault then waits for the first long Hindi text.

**2. Count while it comes.** Without a limit one caller can fill your memory. The header `content-length` may be missing, so the count of the bytes that really came decides:

```js
size += piece.length;
if (size > LIMIT) return null;
```

**3. Answer, do not hang up.** `req.destroy()` looks like a good way to stop a long body. But request and answer use the same connection, and it takes the `413` with it. Leaving the loop with `return` keeps it open, so the answer goes out. (If megabytes are still on their way, even this may not reach the caller. Big servers therefore read a while longer and throw the pieces away.)

**4. Two questions on the text.** `JSON.parse` throws for broken JSON, so it stands in a `try`. Then comes the shape. `null` is right JSON, and `null.title` throws; `sent?.title` does not.

**5. Build the wish yourself.** Only `title` and `author` are taken over. A caller who also sends an `id` changes nothing.

## Common mistakes

- **`JSON.parse` without a `try`.** `handle` is async, so its promise is rejected, nobody hears it, and the server ends.
- **`text.length > 500`.** That counts letters, and in Hindi 500 bytes are far fewer letters.
- **`>=` for `>`.** The body of exactly 500 bytes is lost.

At work `express.json({ limit: 500 })` does steps 1 and 2, and answers 400 and 413 for you.

## The whole solution

[[code-tabs]]
