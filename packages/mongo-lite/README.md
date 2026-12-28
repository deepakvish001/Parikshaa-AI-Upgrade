# mongo-lite

A small in-memory database that the official MongoDB driver talks to as to any server, for Code Studio's MongoDB problems
([WEB-STUDIO.md](../../docs/learn/WEB-STUDIO.md), part three). Our own code; the one library in it is `bson` (Apache 2.0). Nothing of MongoDB's server is in it.

## Start it

```sh
npm ci && npm run build -w @parikshaa/mongo-lite
node packages/mongo-lite/dist/main.js --port 27017 --db shop --seed seed.json
```

It prints one line when it is ready, `{"ready":true,"url":"mongodb://127.0.0.1:27017/shop","port":27017}`, and listens on that address alone (`--host`, `--port 0`
for any free port). The address names the database, so a learner's program says `new MongoClient(process.env.MONGO_URL)` and `client.db()`, with no name.
Everything is gone when it stops.

## The seed

EJSON: each collection's name with its documents, or with its indexes and validator too.

```json
{
  "users": [{ "_id": 1, "name": "Asha" }],
  "orders": {
    "docs": [{ "_id": { "$oid": "65a000000000000000000001" }, "at": { "$date": "2026-01-02T00:00:00Z" }, "total": 120 }],
    "indexes": [{ "key": { "no": 1 }, "unique": true }],
    "validator": { "total": { "$gte": 0 } }
  }
}
```

A seed that the database would refuse stops the start, with the reason.

## Asking it from a judge

Both ways give `{url, find(collection, filter), command({…})}`, in relaxed extended JSON, which is the judge's `Database`:

```js
import { control, start } from "@parikshaa/mongo-lite";

// In this process:
const db = await start({ port: 0, db: "app", seed });       // and db.close()

// In a sandbox: start `node dist/main.js --port 0 --db app --seed seed.json --control` there, and give its child process.
const db = await control(child, "app");

await db.find("orders", { n: 2 });                         // [{_id: {$oid: "…"}, n: 2, …}]
await db.command({ count: "orders", query: { n: 2 } });    // {n: 1, ok: 1}
```

`--control` reads one command a line on standard input and answers one line on standard output. Only who started it holds that pipe; the learner's program does not.

## What it has

- **Queries:** every comparison, logical, array, element and regular-expression operator; `$expr`, `$jsonSchema`; projections with `$slice`, `$elemMatch`, `field.$`; `collation` (strength 1 to 3).
- **Writes:** every update operator, `arrayFilters`, `$[]`, `$`, pipelines, upserts, `findOneAnd…`, `bulkWrite` of a collection.
- **Aggregation:** all the usual stages with `$lookup` (both forms), `$graphLookup`, `$facet`, `$setWindowFields`, `$densify`, `$fill`, `$out`, `$merge`; some 150 expression operators.
- **Indexes:** unique, compound, partial, sparse, TTL (swept every 60 s, as on the real server), hashed, hidden, with a collation, over lists. Documents come in the order of the index that serves a query.
- **`explain`** of a find, count, distinct and pipeline (`$lookup`'s numbers too): the stages, the index and its direction, `nReturned`, keys and documents examined. A `$group` or a `$lookup` by two fields is inside the plan, which then stands in `winningPlan.queryPlan`, as in 9.0. No `indexBounds`, no `slotBasedPlan`, no rejected plans, and times are 0.
- **Validators** with the full `errInfo`; **transactions** with snapshots, write conflicts and `TransientTransactionError`; the server's own error codes and words.

## What it lacks

It says so by name (code 238, `Parikshaa's practice database does not have …`): text search, location queries and indexes, wildcard indexes, change streams, views, capped, time series and clustered
collections, `$where`, `$function`, `$accumulator`, `$meta`, `mapReduce`, `client.bulkWrite` over several collections, users, statistics commands. A regular expression that JavaScript cannot say is refused too.

Known differences that are **not** errors:

| | |
|---|---|
| `1` and `1.0` | The driver sends whole numbers as integers, so programs do not notice. But `new Double(5)`, a small `Long`, or a division that comes out whole is an `int` to `$type` here, a `double` or `long` there |
| `$ln`, `$log`, `$log10`, `$exp`, `$pow`, trigonometry | The last digit may differ: another maths library. `$sum`, `$avg`, `$round` are the server's to the digit |
| Documents that sort alike, `$group` and `$addToSet` without a `$sort` | The real server promises no order; ours is that of insertion. So a solution that forgets the tie-breaker may pass on one and fail on the other |
| An index chosen among several, in a tangle of `$or`, `$nor`, `$not` | The same documents, perhaps in another order when no sort is asked |
| An expression that would fail on a document no answer needs | Ours may fail where the real server never looks |
| `keyValue` of a duplicate under an index with a collation | The text itself; the real server gives its sorting key, in hex |
| Which side of an `$or` comes first when no sort is asked for | The server has its own order for them. Beside another condition on the same index it may also merge the sides, where ours tells of one scan with more keys |
| `explain` of a `$group` by an indexed field, or of a `$match` on a field that `$project` or `$set` only renamed | The server may skip from value to value (`DISTINCT_SCAN`), or filter before the renaming; ours looks at more |
| Statistics of time and size | Not measured |

## How it is held to the real one

`src/compare.test.ts`, on real MongoDB 9.0.9:

- **2,139 listed operations** (`src/testing/cases-*.ts`), answers and errors to the letter. All the same but those in `src/testing/known.ts`, each with its reason. The real answers are kept in
  `src/testing/real.json`, so every `npm test` compares, with no MongoDB there.
- **Random operations** (`src/testing/fuzz.ts`): filters, updates, projections, expressions, pipelines, dates in eight time zones, on documents of every shape.
- **Random questions of an index of three fields** (`src/testing/plans.ts`): the plan, the order of the documents, the keys and documents looked at. None differs.
- **Mongoose** 9, 51 steps of what a learner does with it.

All but the first need the real server. CI's job `mongo` starts it as a throwaway container; it is only ever a test's yardstick, since its licence (SSPL) does not allow offering it. By hand, with a MongoDB 9.0 replica set of your own:

```sh
MONGO_REAL_URL="mongodb://127.0.0.1:27017/?replicaSet=rs0" npm test -w @parikshaa/mongo-lite   # FUZZ_SEED=7 FUZZ_ROUNDS=200 for other and more
MONGO_RECORD=1 MONGO_REAL_URL=… npm test -w @parikshaa/mongo-lite                                 # after adding an operation: writes real.json again
```

A difference that a problem meets: add the operation to a `cases-*.ts` file, record, then repair. Let no operation rest on an order that
MongoDB leaves open: `$sort` after a `$group`, `_id` as the last key of a sort. `$group` gives its groups in another order at every start of the real server.

## A problem on both databases

For whoever writes problems: every solution, the right one and the wrong ones, judged on ours and on real MongoDB side by side. Linux; `npm ci && npm run build` first.

```sh
packages/mongo-lite/real/mongod.sh                       # once: fetches a real MongoDB outside the repository, starts it, prints MONGO_REAL_URL
MONGO_REAL_URL="mongodb://127.0.0.1:27117/?replicaSet=rs0" node packages/mongo-lite/real/both.mjs content/launch/W8/web-mongo-groups
```

`VERDICT` means that a check passes on one of them only: repair the problem, or tell us if ours is wrong. `answers` means the same verdicts with another answer somewhere; look whether it is
an order nobody asked for, or requests at the same moment. It runs the solutions on your machine, unprotected: our own content only.
