## The idea

A screen that has the map does not need it again. It needs one word: "still the same". For that the server must know what the caller has (a tag or a date) and what it has itself, and it must learn this **without doing the work**. `stamp` is that cheap knowledge.

## Step by step

**1. Choose the kind first.** `req.accepts(["json", "svg"])` gives the kind the caller likes best, `"json"` for `*/*`, and `false` if neither fits. The answer depends on a request header, so `res.vary("Accept")` tells every cache to keep the two apart.

**2. The tag** names the exact bytes: route, version and kind.

```js
ETag: `"${route}-${now.version}-${kind}"`
```

A date could not do it: a date in a header has whole seconds, and two changes can share one.

**3. Compare.** Once the two headers are set, `req.fresh` compares them with what came. It knows lists, `W/`, and that a tag goes before a date.

```js
if (req.fresh) return res.status(304).end();
```

**4. Only now draw.** The line with `draw` stands after the `304`.

`Cache-Control: no-cache` fits this: a screen keeps its copy, but asks before each use.

## Common mistakes

- **Leaving it to Express.** `res.send` makes an `ETag` by itself and even answers `304`, but it makes the tag from the finished body. It saves the sending, not the drawing. A tag you hash from the body has the same fault.
- **One tag for both kinds.** A program with the JSON asks for the picture and hears "nothing changed".
- **`sent === tag`.** Right in the first test, wrong for a list. `res.send` still turns that answer into a `304`, but only after the drawing. Some servers in between also turn a tag into `W/"..."` when they compress an answer.
- **Tag or date.** An old tag says that the copy is old. A date that happens to fit must not overrule it.
- **Milliseconds.** `changedAt` has them, the header does not. Compare whole seconds, or the date never fits.

At work `express.static` does all this for files, from their size and time of change.

## The whole solution

[[code-tabs]]
