## What I saw

"The first donor each morning sees the right page" was the best sentence in the report. A fault that depends on **who came first** is not in the sign-in and not in the ledger. Something is remembered.

So I restarted the app, signed in as Mr Kulkarni and asked for `/api/me/donations`. Then I signed in as Mrs Deshpande and asked again. His page came. I looked at `GET /ops/readings`: `gifts` stood at 1. For her question the ledger had not been read at all.

## Where it was

Who can answer without the ledger? `cache.js`. Its two lines explain both reports:

```js
const key = req.path;
if (kept.has(key)) return res.json(kept.get(key));
```

The key is the question as the cache understands it. It has the path only, so it does not know **who** is asking, and it does not know **which month**, since `?month=2026-06` is not a part of `req.path`. And `server.js` puts `keep` in front of everything under `/api`, before `me.js` looks whether anyone is signed in. A signed-out visitor got the kept page too.

## The repair

Two kinds of answers go two ways. The personal ones never meet the cache:

```js
app.use("/api/me", me);
app.use("/api", keep, open);
```

The shared ones keep their place in it, by the whole address: `const key = req.originalUrl`.

One thing is left. `keep` had also been telling browsers and every machine on the way `Cache-Control: public`. In `me.js` the first step now says `private, no-store`, so nobody else keeps the page for us either.

## Why the short repairs fall short

- **Adding the person to the key** gives Mrs Deshpande her page and leaves May in June. With the person in the key of the menu too, the ledger is read again for each donor.
- **Throwing the cache out** makes each answer right, and brings back the slow ledger, for whose sake it was built.
- **Leaving out `/api/me/donations` alone** forgets the certificate, with the same PAN in it.
- **Testing `path.startsWith("/me")`** catches `/menu` as well.

## Seeing it sooner

For each kept answer, ask one question: what could change this answer? The person, the month, the language, all of it belongs in the key, or the answer does not belong in the cache. And test with two people, never one. With a single test user a shared page looks perfect.

## The whole solution

[[code-tabs]]
