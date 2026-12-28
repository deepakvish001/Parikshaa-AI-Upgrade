## The idea

Something that must hold for a whole group of routes should be written **once, at the door of the group**. A `Router` has its own `use`: what stands there first sees each request that enters this router, and no other request. So the key is not a question of comparing addresses. It is a question of where the function stands.

## Step by step

**1. The door.** The first thing in `office.js`:

```js
office.use((req, res, next) => {
  if (req.get("x-office-key") !== process.env.OFFICE_KEY) {
    return res.status(401).json({ error: "Office key needed" });
  }
  calls += 1;
  next();
});
```

`req.get` does not care about capitals in a header's name. The count stands after the check, so a refused request never reaches it.

**2. An address that does not exist.** The door comes before the routes, so `/office/secrets` is refused before anybody looks whether it exists. With the right key no office route fits, the request leaves the router again and reaches the last function of `server.js`, which says 404.

**3. The mounting.** `app.use("/office", office)` stands before that last function. Express matches `/office` as a whole piece of the path, so `/office-hours` does not enter, and it ignores capitals, so `/OFFICE/dues` does.

## Why not compare the address yourself

A check like `req.path.startsWith("/office/")` in front of the whole app decides by **its own** rule what the office is, and the routes are then found by Express's rule. Wherever the two differ there is a hole: `/OFFICE/dues` passes the check as a stranger and is still served. Real systems have been opened in this way. When the router that serves the routes is also the one that guards them, there is only one rule.

## Common mistakes

- **Mounting the guarded router at the root**, with `app.use(office)`. Every request that nobody has answered walks in, so `/tea` gets 401 in place of 404.
- **Writing the check at each route.** It works until somebody adds a route and forgets it. And an unknown office address says 404, which tells a stranger what exists.
- **Counting before the check.** Then strangers push the number up.

## The whole solution

[[code-tabs]]
