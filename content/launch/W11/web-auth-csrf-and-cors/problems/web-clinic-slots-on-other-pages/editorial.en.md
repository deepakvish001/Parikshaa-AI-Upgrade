## The idea

A browser lets a page send a request to another origin, but it does not let the page **read** the answer unless the answer says so. That rule is the same-origin policy, and the header that opens it is part of **CORS** (Cross-Origin Resource Sharing). So the work is small: look at who asks, compare with our list, and add one header or not.

An origin is scheme, host and port. `http://gupta-chemist.example`, `https://gupta-chemist.example` and `https://gupta-chemist.example:8443` are three different origins.

## Step by step

**1. Compare the whole text.** A browser always writes an origin in the same form, so an exact comparison is enough:

```js
if (ALLOWED.includes(origin)) res.set("Access-Control-Allow-Origin", origin);
```

The header takes one origin, not a list. That is why we send back the one that asked, and only after finding it in our list.

**2. Say that the answer varies.** `res.vary("Origin")` stands before the `if`. Suppose a cache keeps the answer that a stranger got. Without `Vary` it may give the same copy, with no permission in it, to the chemist's page.

**3. Always go on.** `next()` runs for everyone. Who stops the stranger's page? Its browser, not our server.

## This is not a lock

Any program can ask without a browser, or write any `Origin` it likes. CORS only decides which **pages** may read an answer in a visitor's browser. Free slots are no secret, so this is fine here. Private data needs a login as well.

## Common mistakes

- **Sending back whatever came in.** It looks careful, but it allows every site there is.
- **`startsWith` or `includes` on the text.** Another site's name can begin with ours: `https://gupta-chemist.example.other.example`.
- **Comparing the host alone.** An `http` page, which anyone on the same Wi-Fi can change, then counts as the chemist.
- **Allowing `null`.** Many unrelated pages send it, such as a file opened from the disk. It names nobody.
- **Answering `403`.** It protects nothing.

`Access-Control-Allow-Origin: *` is right for data that every site may show. Here the clinic wanted a list. At work people often use the package `cors`, which needs the same list.

## The whole solution

[[code-tabs]]
