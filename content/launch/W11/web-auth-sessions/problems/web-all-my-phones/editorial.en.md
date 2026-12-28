## The idea

A person cannot protect logins that they cannot see. A list of devices makes them visible, and one press ends the sold phone. But this page is a new target as well: it speaks about secrets, and it can throw people out. So two questions go with every route. **What does the answer give away? Whose sessions can this touch?**

## Step by step

**1. Only mine.** One helper answers the second question for all four routes:

```js
const mine = (req) => [...sessions].filter(([, one]) => one.personId === req.session.personId);
```

An id from the path is only a wish. It is looked for among the person's own sessions, so a neighbour's id is not found, just like one that never existed. The same `404` for both tells nobody that the neighbour's session is there.

**2. A second name.** The cookie has `HttpOnly`, so that no script on the page can read the secret id. If the list sends it, every script can. A name that may be shown is the SHA-256 of the secret id: always the same, and nobody can walk back from it. A random name kept in the session is just as good.

**3. End the others.** Go over `mine` and leave out `req.sid`.

**4. A new password.** People change it because they fear that somebody else is in. A thief who is logged in does not need the password any more, only the session. So all sessions end, and this device gets a fresh one. Its id is new too, because the thief may have a copy of exactly this cookie.

Do this after `changePassword` has answered `true`. If you end the sessions first, a wrong `current` logs everybody out for nothing.

## Common mistakes

- **1, 2, 3 as public ids.** When the first one ends, the others move up, and the next press ends the wrong phone.
- **`sessions.clear()`** for "the others". On your own machine you are the only person, and it seems to work.
- **Ending by the device's name.** Two phones may both be called "Phone".

At work the sessions lie in a database, with an index on the person, so that nobody walks over all of them. A real server takes the device's name from the `User-Agent` header, adds a rough place, and sends a mail after a change of password.

## The whole solution

[[code-tabs]]
