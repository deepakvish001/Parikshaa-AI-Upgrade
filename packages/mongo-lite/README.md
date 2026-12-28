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
