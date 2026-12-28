## The idea

An id is only as good as the number of people who know it. Before login it opens a half written text, so nobody guards it much. At login the same id would suddenly open a person's account. Whoever knew it before then has the account as well.

This attack is called **session fixation**. The thief does not steal an id. They **give** one, and wait. So the rule is: when the rights of a session grow, its id changes.

## Step by step

**1. One place that makes ids.** `begin` makes an id, keeps the session under it and sends the cookie. Nothing else ever adds to the `Map`:

```js
const id = randomBytes(32).toString("base64url");
```

**2. Do not trust an id you did not make.** If the cookie's id is not in the `Map`, treat the visitor as new. If you kept a session under the id that came in, an attacker could choose an easy one, plant it, and read the draft while it is being written.

**3. At login, in this order.** Read the draft from the old session, delete the old session, begin a new one with the draft and the flat. If the old session has a flat already, somebody else may have left it open on this computer: then their draft is not for the next person, and the new one begins empty.

**4. Make a new record, too.** If the old and the new id point to the same object, the old one is still a key to it. The browser has a new cookie, everything looks right, and the thief is in.

## Common mistakes

- **Setting `flat` on the session that is there.** It is the shortest code, and exactly the hole.
- **Deleting without reading first.** Safe, but the visitor's text is gone.
- **Carrying everything over.** Take only what is harmless, here the draft. Never take old rights along.

At work `express-session` has `req.session.regenerate()` for this. It gives an empty session, and you put the draft back yourself. Change the id as well when somebody changes their password or becomes an admin. A real server also throws away visitors' sessions that nobody uses, because every visit makes one.

## The whole solution

[[code-tabs]]
