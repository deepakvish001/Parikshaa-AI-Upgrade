## The idea

Escaping is the first wall. But one place is forgotten, or HTML must come through as it is, like the advice here. Then the browser cannot tell our script from a foreign one. A **Content-Security-Policy** (CSP) gives it a sign: a word that is new for each answer and stands in the header **and** in our script tags. It is called a **nonce**. Whoever wrote the foreign script could not know it.

## Step by step

**1. First of all.** The middleware stands before `express.static` and before the routes. Headers that are set there stay on the answer, whoever finishes it: a page, a file, the `404` or the error handler.

**2. One word for each answer.**

```js
res.locals.nonce = newNonce();
```

`res.locals` lives as long as this answer. If the word is made once at the start, it can be read on any page and is worth nothing after that. For the same reason a shared cache must not keep such a page.

**3. Give it by hand.** `ourScript(nonce, code)` writes the tag only for code from our file. Putting the word into the finished page with `replace` gives it to the foreign script too.

**4. No code in attributes.** An `onclick="…"` cannot carry a nonce, so the browser refuses it. The button gets an `id`, and our script listens:

```js
document.querySelector("#print").addEventListener("click", () => window.print());
```

**5. The other rules.** `default-src` stands in for most missing rules, but not for `base-uri`, `form-action` and `frame-ancestors`. `base-uri 'none'` stops a `<base>` that turns our short addresses to another site. `form-action` holds our forms at home. `frame-ancestors` says who may show us in a frame; otherwise a page can lay ours, unseen, under its own buttons (**clickjacking**). `X-Frame-Options` says that to old browsers and knows no single other site, so `/widget` goes without it.

**6. The address is a secret too.** `/visit?ticket=…` stands in the `Referer` header of the next request. With `same-origin` no other site sees it. `no-referrer` would be stricter, but then the browser sends `Origin: null` with our own forms, and a CSRF guard that reads `Origin` refuses them.

## Common mistakes

- **`'unsafe-inline'`.** All is quiet again, because everything may run again.
- **Comparing `req.url`.** It holds `?day=…` as well; `req.path` does not.
- **Taking the wall for the house.** CSP does not repair the hole; the advice should still be cleaned.

At work `helmet` sets such headers. A new policy is first sent as `Content-Security-Policy-Report-Only`: nothing is stopped, but you learn what would be.

## The whole solution

[[code-tabs]]
