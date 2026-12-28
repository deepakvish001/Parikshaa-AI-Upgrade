## The idea

A password is asked for **once**, at the login. From then on the session id in the cookie is the key, and it knows nothing of the password. So a new password alone changes nothing for a phone that is logged in already. Whoever resets a password often does it because somebody else may be inside: the reset has to close **every open door**, that is each session and each link.

## Step by step

**1. The sessions, all of that person's.** They are found by the person, not by the cookie of the request. The browser that sends the reset may have no session at all, and the phone is somewhere else:

```js
const theirs = (await allSessions()).filter((s) => s.personId === link.personId);
await Promise.all(theirs.map((s) => endSession(s.id)));
```

Without the `filter`, one reset logs out the whole clinic. Without the `await`, the `204` goes out while the phone is still inside.

**2. The password first, then the sessions.** The other way round there is a gap between the two steps: somebody who knows the old password logs in there, and that session lives on.

**3. One use, also at the same moment.** `findLink`, then `removeLink` has a hole in the middle. The second request looks while the first one has not removed anything yet, and both go on. This is a *race*. Ask and remove must be one step:

```js
const link = await takeLink(keyOf(token));
if (link === null || now() >= link.endsAt) return res.status(400)…
```

A real database has such a step as well: `findOneAndDelete` in MongoDB, `DELETE … RETURNING` in PostgreSQL.

**4. A new link ends the older one.** Before the new link is kept, remove what `linksOf` still finds for this person. Then there is never more than one good letter in the mailbox.

## Common mistakes

- **`endSession(req.cookies.sid)`.** That logs out Farida at the desk and leaves the phone alone.
- **Taking the link before the password was looked at.** A password that is too short would cost a new letter.
- **`forEach` with an `async` function.** Nobody waits for it, so the answer comes too early.

A login in a signed token (JWT) that the server does not keep cannot be ended like this. It needs a short life, or a list the server looks at. That is one good reason to keep sessions in a store.

## The whole solution

[[code-tabs]]
