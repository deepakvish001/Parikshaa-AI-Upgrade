## The idea

An address can fit **more than one route**. `/books/today` fits the route written for it, but it also fits `/books/:number`, because `:number` takes any word. Express does not look for the better one. It tries the routes from the top of the file, and the first that fits runs. So the special address must stand above the general one.

## Step by step

**1. Follow the request.** Read the starter as Express does. `/books` is not the address. `/books/:number` fits, with `"today"` as the number. `Number("today")` is `NaN`, no book has that number, and the answer is `404`. The route for today's book, a few lines further down, is never asked.

**2. The special ones first.** Move the route up. Its code was right all the time:

```js
app.get("/books/today", (req, res) => {
  res.json(books.find((b) => b.number === todaysNumber));
});
```

**3. The new route.** The count has the same trouble, so it goes to the same place, above `/books/:number`:

```js
app.get("/books/count", (req, res) => {
  res.json({ count: books.length });
});
```

**4. What is left.** Now only words that nobody else wanted reach `/books/:number`: real numbers, wrong numbers, and `tomorrow`.

The order matters only between routes that can fit the same request. `/books` and `/books/today` may stand in any order, because `app.get("/books")` does not fit the longer address.

## Common mistakes

- **Adding the new route at the end of the file.** It is the usual place to write, and here it is the one place where it never runs. Nothing warns you.
- **Asking for "today" inside the general route.** An `if` there works. But with every special word that route grows, and it no longer does what its address says.
- **Another address for the general route,** such as `/book/:number`. The clash is gone, and so are the links that people have saved.

## The whole solution

[[code-tabs]]
