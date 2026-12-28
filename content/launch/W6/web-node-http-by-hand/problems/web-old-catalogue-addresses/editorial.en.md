## The idea

A redirect is an answer without content: "not here, over there". The status says for how long, `Location` says where. The browser then sends a **second request** of its own. Your server's work is over with the first one, and that is where the mistakes happen: the function has answered, but it is still running.

## Step by step

**1. One small function.** All three redirects have the same shape:

```js
function redirect(res, status, location) {
  res.writeHead(status, { location });
  res.end();
}
```

**2. Leave after the answer.** `res.end()` ends the answer, not your function. The next line runs too. So each redirect is written with `return`:

```js
if (pathname === "/search.php") return redirect(res, 301, `/search${search}`);
```

Without it `newCatalogue` writes a second head. Node throws `ERR_HTTP_HEADERS_SENT`, nobody catches it, and the server falls. The first visitor sees nothing of this, the next one finds nobody there.

**3. For ever or for today.** A browser may remember a `301` and next time go to the new address without asking you. That is right for a card's number. For the book of the day it would show today's book tomorrow as well, so that one gets `302`.

**4. The query as it is.** `search` is the text from the question mark on, or empty. It is still in code, `%26` and all, so it can go into the new address untouched.

**5. Unknown numbers.** `Map.get` gives `undefined`. Ask before you build the address.

## Common mistakes

- **No `return`.** The redirect looks perfect in the browser, and the log is full of falls.
- **Rebuilding the query from `searchParams`.** `get` has taken the codes away. An `&` in the words now cuts the query in two.
- **`301` for everything.** You cannot call it back: the browsers that remember it no longer ask you.

At work you will also meet `308` and `307`. They are `301` and `302` with a promise that a `POST` stays a `POST`.

## The whole solution

[[code-tabs]]
