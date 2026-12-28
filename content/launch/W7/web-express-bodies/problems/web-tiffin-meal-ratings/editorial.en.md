## The idea

A request comes in two parts: first the address and the headers, then the body, as plain bytes. Express gives you the first part at once. It does not read the body until you ask for it, so `req.body` is `undefined`. Taking `stars` out of `undefined` throws an error, and Express turns that error into `500`.

## Step by step

**1. Read the body before the routes.** `express.json()` reads the bytes, turns the JSON into an object and puts it in `req.body`:

```js
app.use(express.json());
```

Express goes through your file from top to bottom. This line must stand above the route that needs the body.

**2. Think of the request without JSON.** `express.json()` reads a body only when its header says `application/json`. For an empty request, or for `text/plain`, it does nothing, and `req.body` is still `undefined`. That is what to ask for. Answer `400` and `return`, so that nothing is kept.

## Common mistakes

- **The reading stands below the route.** The route answers first, and the body is still `undefined` there.
- **`const { stars, note } = req.body ?? {}`** hides the fault: an empty request is kept as a rating with nothing in it.
- **`if (!req.body?.stars)`** also refuses `0`, which is a real rating here.
- **`express.json({ type: "*/*" })`** reads everything as if it were JSON, also what was never meant to be.

## The whole solution

[[code-tabs]]

Older pages speak of the package `body-parser`. `express.json()` is the same reader, and it comes with Express. JSON that is broken gets `400` from it before your route is asked. An empty body that still says it is JSON becomes `{}`; checking the fields themselves comes in a later chapter.
