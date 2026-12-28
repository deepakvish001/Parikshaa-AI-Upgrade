# mongo-lite

A small in-memory database that the official MongoDB driver talks to as to any server, for Code Studio's MongoDB problems
([WEB-STUDIO.md](../../docs/learn/WEB-STUDIO.md), part three). Our own code, on `bson` (Apache 2.0) and `mingo` (MIT). Nothing of MongoDB's server is in it.

## Start it

```sh
npm ci && npm run build -w @parikshaa/mongo-lite
node packages/mongo-lite/dist/main.js --port 27017 --db shop --seed seed.json
```

It prints one line when it is ready, `{"ready":true,"url":"mongodb://127.0.0.1:27017","port":27017}`, and listens on that address alone (`--host`, `--port 0` for any
free port). A learner's program connects with `new MongoClient("mongodb://127.0.0.1:27017")` and `client.db("shop")`. Everything is gone when it stops.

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

`--control`: one command a line on standard input, as EJSON, one answer a line on standard output. Only who started it holds that pipe; the learner's program
does not. Any command works, `$db` says where:

```
{"$db":"shop","count":"orders","query":{"n":2}}          →  {"n":1,"ok":1}
{"$db":"shop","find":"orders","filter":{"n":2},"batchSize":100000}  →  {"cursor":{"firstBatch":[…],…},"ok":1}
```

Inside Node: `import { start } from "@parikshaa/mongo-lite"`, `const s = await start({ port: 0, db: "shop", seed })`, `s.url`, `await s.command("shop", { count: "orders" })`, `await s.close()`.
