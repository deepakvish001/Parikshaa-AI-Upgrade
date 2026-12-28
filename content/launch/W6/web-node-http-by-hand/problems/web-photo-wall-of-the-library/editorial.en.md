## The idea

An address is only text that a stranger wrote. Before it becomes the path of a file, it goes through three steps, and their order is the whole lesson: **decode it, work out where it leads, then look whether that place is inside the folder.** A check that comes earlier looks at a text which still changes afterwards.

## Step by step

**1. Decode once, inside `try`.** `pathname` leaves out the query but keeps the `%` codes. `decodeURIComponent` turns `%20` into a space and throws on a lone `%`:

```js
name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
```

Our handler is an `async` function. Without `try` the error becomes a rejected promise that nobody hears, and Node ends the whole server.

**2. Where does it lead?** `join(WALL, name)` works out every `..` and gives the real place. `resolve` would not do: a name that begins with `/` makes it forget the folder.

**3. Inside or not?** `file.startsWith(WALL + sep)`. The `sep` at the end matters: `wall-old` begins with `wall` too.

**4. Read, or 404.** Missing file, folder, forbidden character: `readFile` fails each time, and one `catch` answers. Outside the wall the answer is the same `404`; a `403` would tell the caller that something lies there.

**5. The type.** A browser goes by the content-type, not by the name. A CSS file sent as `text/plain` is not used by a page with a doctype. For unknown endings `application/octet-stream` says "just bytes".

## Common mistakes

- **Trusting `new URL`.** It folds `/../` and `/%2e%2e/`, so the first tries look safe. But `%2f` is not a slash to it, and `/..%2fmembers.json` passes.
- **Looking for `..` before decoding.** `%2e%2e%2f` holds no dot at that moment.
- **`readFile(file, "utf8")`.** All goes well until the first `.jpg`, whose bytes are not text. Send the bytes as they are.

At work people take `express.static` or let nginx do it. Both follow these same steps.

## The whole solution

[[code-tabs]]
