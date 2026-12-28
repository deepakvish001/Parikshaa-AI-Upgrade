## The idea

A forgotten login is an open door, and the person who forgot it will not come back to close it. So the server closes it, by its own clock.

One limit is not enough. **Without use** protects the tablet that somebody left on the table. But a thief who has copied the id uses it every few minutes, and for them that limit never comes. **In any case** ends the session even then. So a stolen id is worth 12 hours at most.

## Step by step

**1. Write down two times at login.** `startedAt` never changes again, `usedAt` moves. Keep the limits beside them, and the rule later needs no `if` for the two kinds of login:

```js
sessions.set(id, { badge, limits, startedAt: now(), usedAt: now() });
```

**2. Look first, then count the use.** The order is the whole trick. If you set `usedAt` before you look, the request that comes too late wakes the session up, and the next one is let in.

**3. Exactly at the limit.** "After 30 minutes it is dead" means `>=`. Read such a sentence twice: it decides one character.

**4. Remove what has ended.** Then no later change in the code can bring it back.

**5. The cookie is a convenience.** Without `Max-Age` most browsers drop it when they close, which is right on a shared tablet. With it, a phone stays logged in overnight. But the browser decides nothing about safety: a copied id is sent by any program, without any date.

## Common mistakes

- **Only `maxAge` on the cookie.** It looks finished when you test in a browser.
- **A long login without an end on the server**, "because the person asked for it".
- **A page that asks for news every minute.** Each of its requests is a use, so a forgotten tablet never becomes unused. A real server leaves such requests out.

At work `express-session` has `rolling: true`, which moves the end with each use. The limit in any case you add yourself. A real server also sweeps the store now and then, because the id of a forgotten session may never come again.

## The whole solution

[[code-tabs]]
