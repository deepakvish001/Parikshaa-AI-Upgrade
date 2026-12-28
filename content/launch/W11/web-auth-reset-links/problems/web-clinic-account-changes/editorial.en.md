## The idea

A session says: somebody logged in here, some time ago. It does not say who sits at the computer **now**. Reading the day's list may rest on that. Changing the password or the email may not, because after it the account belongs to whoever did it. So ask again, and afterwards close everything the old secret had opened.

## Step by step

**1. The old password.** Without it, one minute at an unlocked computer is enough to take an account. A wrong one is `403`: we know who is logged in, but this they may not do.

**2. Close all doors, then open one.** The order is: new password, links, sessions, a new session for this browser:

```js
await setPassword(req.person.id, newPassword);
await closeLinks(req.person.id);
await Promise.all(mine.map((s) => endSession(s.id)));
await startSession(res, req.person.id);
```

Why a new id? If somebody has copied the old one, they would stay inside together with the owner. The links matter just as much: a change of email asked for yesterday would still go through, and a new reset link would then go to the wrong mailbox.

**3. The new email is a wish.** It stands in the link, not with the person, until the letter comes back. That also saves whoever has mistyped it: they can still log in with the old address. The notice to the **old** address is the only sign an owner gets when it was not them.

**4. Is the address free?** Between the letter and the click, minutes pass, and somebody else may take the address. A check at the time of asking is too early. Let the store decide in one step, and look at its answer:

```js
const changed = await changeEmail(link.personId, link.email);
if (!changed) return res.status(409).json({ error: "This email belongs to another account" });
```

In a database a *unique index* does this. `409` tells something only to a person who can read that mailbox. `/account/email` keeps silent, so nobody can use it to try out addresses.

## Common mistakes

- **Ending all sessions but this one, and keeping its id.** Half of the work.
- **Closing only the reset links**, and forgetting the email change that waits.
- **Not looking at what `changeEmail` returns.** The page says "done", and nothing was done.

At work the owner also gets a notice when the password changes, wrong old passwords are limited (next chapter), and accounts with a second factor ask for that too.

## The whole solution

[[code-tabs]]
