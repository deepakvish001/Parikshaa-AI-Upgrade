## The idea

The counting is easy: a fixed minute, as in the first problem. The two hard questions are **where** the count lives and **whose** it is. It must live where both servers see it, and it must hang on something the caller cannot change by himself.

## Step by step

**1. One key for each count.** The key says which rule and which caller: `login, address 203.0.113.7`. Without the rule in it, ten searches would use up the logins. The words `person` and `address` keep the two kinds apart.

**2. Add first, then look.** Reading a count and writing it back are two steps with a wait between them. Twelve requests at one moment all read 0, and all pass. A database can do it in one step:

```js
const count = await add(key, endsAt);
if (count > rule.limit) { /* 429 */ }
```

Now every request gets a number of its own, on whichever server it is. In MongoDB this is `findOneAndUpdate` with `$inc`, `$setOnInsert` for the end, and `upsert: true`; an index that deletes old documents (TTL) does the cleaning.

**3. Whom to believe.** `X-Forwarded-For` is a header like any other: the caller may send one with anything in it. Our proxy does not delete that, it adds the address it really sees at the right. So count from the right, as many places as we have proxies:

```js
return seen.at(-PROXIES) || own;
```

With no proxy, nobody of ours has written the header, so it is not read at all.

**4. Person or address?** Many people share one address: a hostel, an office, a whole mobile network. So a signed-in person is counted as a person. At the login nobody is known yet, so there the address must do. That is only one wall: the next problem adds a count by account.

## Common mistakes

- **The first address of the list.** The caller writes a new one each time and has no limit at all. In Express `app.set("trust proxy", true)` does the same; give the **number** of your proxies instead, and `req.ip` is right.
- **A `Map` in the server.** With two servers everybody gets twice as much, and a restart gives it all back.
- **`endsAt` in seconds.** The database thinks that the row ended long ago, and each count begins at 1.

Decide also what happens when the database is down: let all through, or nobody? For a search most people choose the first, for a login it deserves a talk.

## The whole solution

[[code-tabs]]
