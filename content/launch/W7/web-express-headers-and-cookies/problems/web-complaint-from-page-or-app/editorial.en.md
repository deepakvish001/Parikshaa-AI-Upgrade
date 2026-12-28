## The idea

One address can serve two callers if we listen to two different headers. `Content-Type` says **what was sent**: a form or JSON. `Accept` says **what is wanted back**. The `POST` looks at the first, the `GET` at the second. The complaint itself is the same for both; only its dress changes on the way out.

## Step by step

**1. After a form, send the browser on.** If the `POST` itself answered with a page, a press on Reload would send the complaint again. `303 See Other` says: done, now **GET** this address.

```js
if (req.is("urlencoded")) return res.redirect(303, address);
```

Reload now repeats only the `GET`. The plain `res.redirect(address)` sends `302`. Browsers turn that into a `GET` too, but by habit: only `303` promises it.

**2. HTML or JSON.** `Accept` holds a list with `q` numbers, from 0 to 1. A browser takes `*/*` as well, only less gladly. `res.format` weighs all this for us:

```js
res.format({ json: …, html: …, default: … });
```

If the caller takes anything, the first key wins, so `json` stands first. `default` is called when nothing fits; there we send `406`. `res.format` also sets `Vary: Accept`, so a cache keeps the two answers apart.

**3. Words are not HTML.** Where a text goes into a page, the five signs with a meaning in HTML are replaced:

```js
const escapeHtml = (text) => text.replace(/[&<>"']/g, (sign) => SAFE[sign]);
```

We do it at the last moment, for the page alone. The box keeps what was written, and the app gets it unchanged. At work a template engine such as EJS does this with `<%= %>`.

## Common mistakes

- **`accept.includes("text/html")`.** An app that sends `application/json, text/html;q=0.5` likes JSON better and gets a page.
- **Making the words safe before they are kept.** The page is right, but the app shows `didn&#39;t` on the phone.
- **Replacing `&` last.** `<` becomes `&lt;` and then `&amp;lt;`: the reader sees `&lt;` in place of `<`.
- **Forgetting `bus`.** It comes from the same stranger as `text`.

## The whole solution

[[code-tabs]]
