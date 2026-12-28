## The idea

`express.static(folder)` turns a folder into addresses: whatever lies in it, anyone may fetch. So the safety is not in the middleware, it is in **which folder you name**. A folder made for visitors holds only what visitors may have; the program, the data and the settings lie beside it, never inside.

The starter names `"."`, the whole project. The posters work, and so does `/sellers.json`.

## Step by step

**1. One folder, one address.** The first argument of `app.use` is where the folder appears:

```js
app.use("/wall", express.static("public"));
```

A request for `/wall/wall.css` loses its `/wall` and becomes `public/wall.css`. The type comes from the file's ending, `/wall/` gives `index.html`, and an address with `..` or a file that begins with a dot is not served.

**2. What it does not find, it passes on.** `express.static` does not answer 404. It calls the next function, so your routes can still have their turn. It does the same for a `POST`.

**3. The last function answers.** When nobody before it has answered, nobody will. A plain `app.use` at the end, with no address, catches every address and every method:

```js
app.use((req, res) => {
  res.status(404).json({ error: "Nothing here" });
});
```

Without it Express sends its own HTML page, and a client that reads JSON falls over it.

## Common mistakes

- **Leaving the old line in place.** The new folder works, so nobody looks at `/sellers.json` again. Try the addresses that must fail too.
- **`app.get` for the last function.** A `POST` to a wrong address still gets the HTML page.
- **A route for each file.** It works until somebody adds a poster.
- **Putting the 404 function first.** Order is everything: it would answer all requests.

At work, a CDN or nginx often serves such a folder. The rule stays: only a folder made to be public is made public.

## The whole solution

[[code-tabs]]
