import { MongoClient } from "mongodb";

// Makes the server just started a replica set of one, and waits until it takes writes.
const port = process.argv[2];
const client = new MongoClient(`mongodb://127.0.0.1:${port}/?directConnection=true`, { serverSelectionTimeoutMS: 30_000 });
const admin = client.db("admin");
await admin.command({ replSetInitiate: { _id: "rs0", members: [{ _id: 0, host: `127.0.0.1:${port}` }] } }).catch((e) => {
  if (e.codeName !== "AlreadyInitialized") throw e;
});
for (let i = 0; !(await admin.command({ hello: 1 })).isWritablePrimary; i++) {
  if (i > 100) throw new Error("the server does not become writable: see mongod.log");
  await new Promise((r) => setTimeout(r, 200));
}
console.log(`real MongoDB ${(await admin.command({ buildInfo: 1 })).version} is up`);
await client.close();
