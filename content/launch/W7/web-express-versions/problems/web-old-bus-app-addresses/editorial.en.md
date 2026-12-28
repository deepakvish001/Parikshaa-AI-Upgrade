## The idea

An address that we gave to others is a promise. When it changes, the old one must still say something true, and HTTP has a word for each case. **Moved for good** is `308`: go there, and send the same thing again. **Taken away on purpose** is `410`: do not ask again. **Never heard of it** is `404`.

## Step by step

**1. Why `308`.** A phone that posts a complaint and gets `301` or `302` may turn it into a `GET`, and most clients do. The complaint is lost without an error. `308` does not allow that: method and body stay the same.

**2. One rule for all of `/bus`.** Inside `app.use("/bus", …)` Express cuts the front off, so `req.url` is the rest of the address, for every method:

```js
app.use("/bus", (req, res) => res.redirect(308, `/routes${req.url}`));
```

`req.url` is the raw text from the request: the query is in it, and `%20` is still `%20`. We never take the address apart, so nothing can be lost while we put it together again.

**3. The one taken away.** `app.use("/lost-parcels", …)` also holds for `/lost-parcels/31` and for each method. Say in the body where to ask now: a person will read it.

**4. The rest.** A function without a path, after all the routes, gets what nobody has answered. Before them it would answer everything.

At work, one also counts the requests for old addresses. When the count has stayed at zero for some months, the rule can go.

## Common mistakes

- **`301` for everything.** A browser shows the page, so it looks right. The complaint is what gets lost.
- **`req.path` in `Location`.** It has no query. The old phone lands on the right route in the wrong language.
- **`req.params.no` in `Location`.** Express has decoded it. The route `C/12` came as `C%2F12` and leaves as `C/12`, which is another address.
- **`app.get` for `410`.** An old phone that posts still hears `404`, as if we had made a mistake.

## The whole solution

[[code-tabs]]
