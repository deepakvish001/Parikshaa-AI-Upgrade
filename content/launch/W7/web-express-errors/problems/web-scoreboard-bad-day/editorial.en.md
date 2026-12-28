## The idea

An API has many routes, and any of them can fail. If each route writes its own answer for a fault, you soon have five kinds of answers, and one of them says too much. So do it in two moves:

1. A route that meets an error **hands it on** and does nothing more: `next(error)`.
2. **One** function at the end of the file turns every error into the answer.

## Step by step

**1. Hand it on.** `next()` with nothing in it means "go on to the next function". `next(error)` means "something is wrong": Express now skips all the routes that are left and looks for an error handler.

```js
if (error) return next(error);
```

The `return` matters. Without it the function runs on to `res.json(…)`, although there is no sheet.

**2. Four parameters.** How does Express know an error handler from other middleware? It counts the parameters. Four means error handler:

```js
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
});
```

You do not use `next` here, but it must stand there. With three, Express takes the function for ordinary middleware and gives it `req, res, next`. Your `error` is then really the request.

**3. After all the routes.** Express goes through the file's functions from top to bottom, and with an error in its hand it goes on **from where it is**. It never turns back. A handler that stands above the routes has been passed already. That was the fault in the starter.

**4. Two readers.** The caller gets a short text that gives nothing away. The full error goes to `console.error`, for the person who has to mend it.

An unknown address is not an error for Express. No route fits, so it answers `404` by itself, and the error handler is not called.

## Common mistakes

- **Three parameters in the handler.** Express says nothing about it. The HTML page simply stays, and now even an unknown address gets a `500`.
- **`res.json({ error: error.message })`.** The status is `200`, so the board takes the fault for a sheet. And the message holds a piece of the file, or its path on your server.
- **`res.json(…)` in the handler without `status(500)`.** The words are right, but a program reads the status first.
- **A new route added below the handler.** Its errors get the HTML page again. The handler stays last.

## The whole solution

[[code-tabs]]
