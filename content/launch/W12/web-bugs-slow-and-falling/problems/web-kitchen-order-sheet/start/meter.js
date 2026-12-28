// Fixed. Opens the database and counts what the program asks of it.
//
// Every command is a trip. A `find`, or an `aggregate` that begins with `$match`, reads the documents
// its best index leads to: one whose first field stands in the filter. Without such an index it reads
// the whole collection. A `$lookup` reads what it joins, or, if `foreignField` has no index, the whole
// other collection for each document that goes in.
import { Router } from "express";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
export const db = client.db();

let asked = [];
client.on("commandStarted", ({ commandName, command }) => asked.push({ commandName, command }));

const quiet = new MongoClient(process.env.MONGO_URL).db();
const sizeOf = (name) => quiet.collection(name).countDocuments();
const leading = async (name) => (await quiet.collection(name).indexes().catch(() => [])).map(({ key }) => Object.keys(key)[0]);

async function readBy(name, filter = {}) {
  const held = Object.assign({}, filter, ...(filter.$and ?? []));
  const usable = (await leading(name)).filter((field) => field in held);
  const counts = usable.map((field) => quiet.collection(name).countDocuments({ [field]: held[field] }));
  return Math.min(await sizeOf(name), ...(await Promise.all(counts)));
}

async function readByLookups(name, pipeline) {
  let read = 0;
  for (const [i, { $lookup }] of pipeline.entries()) {
    if (!$lookup) continue;
    const { from, foreignField, as } = $lookup;
    const sum = { $group: { _id: null, came: { $sum: 1 }, joined: { $sum: { $size: `$${as}` } } } };
    const [{ came, joined } = { came: 0, joined: 0 }] = await quiet.collection(name).aggregate([...pipeline.slice(0, i + 1), sum]).toArray();
    const indexed = !foreignField || (await leading(from)).includes(foreignField);
    read += indexed ? joined : came * (await sizeOf(from));
  }
  return read;
}

async function documentsRead({ commandName, command }) {
  if (commandName === "find") return readBy(command.find, command.filter);
  if (commandName === "count" || commandName === "distinct") return readBy(command[commandName], command.query);
  if (commandName !== "aggregate") return 0;
  const { aggregate: name, pipeline } = command;
  return (await readBy(name, pipeline[0]?.$match)) + (await readByLookups(name, pipeline));
}

export const ops = Router();

ops.post("/meter/reset", (req, res) => {
  asked = [];
  res.status(204).end();
});

ops.get("/meter", async (req, res) => {
  const reads = await Promise.all(asked.map(documentsRead));
  res.json({ trips: reads.length, documentsRead: reads.reduce((sum, n) => sum + n, 0) });
});
