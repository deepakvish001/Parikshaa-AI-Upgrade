## The idea

Three wishes, and each is an **option of an index**: a rule for some documents only, a small list of just the open jobs, and codes that go by themselves.

## Step by step

**1. The rule belongs to the database.** "Look, then write" has a gap between the two. A unique index has none: whoever comes second gets error **11000**. Catch that one, and throw every other error on.

**2. For open jobs only.** `unique` on `serial` alone would forbid the second visit. On `{ serial, open }` it allows one open job, but also just one closed. A **partial index** holds only the documents that meet its filter, and its rule is for those alone:

```js
jobs.createIndex({ serial: 1 }, { unique: true, partialFilterExpression: { open: true } });
```

When a job is closed, its entry leaves the index, and the serial is free again.

**3. A small index for the list.** `{ takenOn: 1 }` with the same filter has 15 entries, not 1215. MongoDB uses it only if the query **says** that it wants nothing else: `{ open: true }`. With `{ open: { $ne: false } }` a job without the field would count as well, and that one is not in the index. So the index is left aside.

**4. Codes that expire.** A TTL index takes a document away so many seconds after the date in its field. `expiresAt` is the end itself, so `expireAfterSeconds: 0`. With a field `madeOn` it would be 1800.

**5. And look at the time all the same.** The sweep runs every 60 seconds and may be late when there is much to do. It cleans up; it does not guard the shelf. The query asks for `expiresAt: { $gt: new Date() }`.

## When, and when not

| Wish | Index |
|---|---|
| each phone number once, for all | `unique` |
| once among some | `unique` and `partialFilterExpression` |
| old sessions, codes, logs go away | TTL, if a minute more does no harm |
| something must **happen** at the end | a job of your own, not TTL |

A partial filter takes only simple tests, such as equality, `$gt`, `$in` and `$exists: true`. `$ne` is refused. And a unique index cannot be made while the data breaks its rule: clean up first.

## Common mistakes

- **Any error means 409.** A lost connection is not a gadget that is here already.
- **A date as text.** The TTL sweep passes over it, for ever.
- **Trust in the sweep.**

## The whole solution

[[code-tabs]]
