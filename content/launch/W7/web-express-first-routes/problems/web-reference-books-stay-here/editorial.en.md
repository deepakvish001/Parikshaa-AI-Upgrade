## The idea

`res.json` sends an answer, but it does **not end your function**. The next line runs as if nothing had happened. When you refuse something, you therefore have to do two things: answer, and leave. Leaving is the work of `return`.

## Step by step

**1. What the starter does.** Somebody asks for the atlas. The `403` goes out, and the caller sees a correct refusal. Then the function goes on: one copy less, one book more in `lent`. Only the last line fails, because the answer has already been sent. Express catches that error and writes it to the log, and the server keeps running. So the caller notices nothing. The log and the evening count do.

**2. Answer and leave.** Put `return` in front of the refusal, and do it for **each** one:

```js
if (book.reference) {
  return res.status(403).json({ error: "Reference books stay here" });
}
```

Express sends nothing of what a route returns. The `return` is there only to stop, and `res.status(403).json(...); return;` on two lines does the same.

**3. The same shape for the new route.** First every reason to say no, then the change, then the good answer:

```js
app.post("/give-back/godan", (req, res) => {
  if (lent === 0) {
    return res.status(409).json({ error: "No copy is out" });
  }
  godan.copies += 1;
  lent -= 1;
  res.json({ title: godan.title, copies: godan.copies });
});
```

Read from the top, everything below the last `if` is allowed. An `else` works as well, but with three reasons it goes three steps to the right.

## Common mistakes

- **Mending only the case that somebody reported.** The atlas is right again, but the third person who wants Godan makes the shelf hold -1 copies.
- **`if (!res.headersSent)` around the last answer.** The error is gone from the log, and the book is still counted as lent. The message has been silenced, not the fault.
- **`return` inside a small helper.** It leaves the helper only. The route that called it goes on.

## The whole solution

[[code-tabs]]
