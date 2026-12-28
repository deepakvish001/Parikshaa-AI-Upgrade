## The idea

An answer has two parts that must agree: the text, and the **content type** that says what the text is. `res.json` takes care of both. You give it the value, and it makes the text and says that it is JSON.

## Step by step

**1. Give it the value.** An array and an object work in the same way:

```js
app.get("/shelf", (req, res) => {
  res.json(shelf);
});
```

With plain Node you wrote this yourself:

```js
res.setHeader("content-type", "application/json; charset=utf-8");
res.end(JSON.stringify(shelf));
```

`res.json` does the same two things in one call, so neither can be forgotten.

**2. The empty list.** `res.json([])` sends `[]` with status `200`. The question "which books are new?" was understood, and the answer is "none". `404` would say that the address does not exist. The app can also go over an empty list with the same loop as a full one, so it needs no special case.

**3. The data stays in one place.** The routes import `data.js` and send what is there. When the librarian adds a book and the server starts again, no route has to change.

## Common mistakes

- **`res.send(JSON.stringify(shelf))`.** It looks right in the browser. But `res.send` sees a string and writes `text/html`, and a program that trusts the content type will not read it as JSON.
- **`res.json(JSON.stringify(shelf))`.** Now the text is made twice, and the app receives one long string instead of a list.
- **A field that is `undefined`.** JSON has no such value, so the field simply disappears from the answer. Use `null` when you want to say "none", as in `closedOn: null`.

`res.send` also makes JSON when it is given an array or an object. Still write `res.json`: the reader then sees at once what goes out.

## The whole solution

[[code-tabs]]
