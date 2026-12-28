import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
const leaves = client.db().collection("leaves");

const PAGE = 5;
const STATES = ["waiting", "granted", "refused"];

const shown = ({ _id, roll, from, to, reason, state }) => ({ id: _id, roll, from, to, reason, state });
const fail = (res, status, error) => res.status(status).json({ error });
const isDay = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
const isText = (value) => typeof value === "string" && value !== "";

/** Fits an application that was not withdrawn. */
const here = (id, more) => ({ _id: new ObjectId(id), withdrawnOn: { $exists: false }, ...more });

/** Changes an application only if it is still waiting at that very moment, and answers. */
async function changeWaiting(res, id, changes) {
  const leave = await leaves.findOneAndUpdate(
    { _id: new ObjectId(id), state: "waiting" },
    { $set: changes },
    { returnDocument: "after" },
  );
  if (leave) return res.json(shown(leave));
  if (await leaves.findOne(here(id))) return fail(res, 409, "This application is decided");
  fail(res, 404, "There is no such application");
}

const app = express();
app.use(express.json());

app.param("id", (req, res, next, id) => {
  if (!ObjectId.isValid(id)) return fail(res, 400, "This is not an id");
  next();
});

app.post("/leaves", async (req, res) => {
  const { roll, from, to, reason } = req.body ?? {};
  if (!Number.isInteger(roll)) return fail(res, 400, "roll must be a whole number");
  if (!isDay(from) || !isDay(to) || from > to) return fail(res, 400, "from and to must be days, in this order");
  if (!isText(reason)) return fail(res, 400, "reason must be text");

  const leave = { roll, from, to, reason, state: "waiting" };
  const { insertedId } = await leaves.insertOne(leave);
  res.status(201).location(`/leaves/${insertedId}`).json(shown(leave));
});

app.get("/leaves", async (req, res) => {
  const { state, roll, after } = req.query;
  const filter = { withdrawnOn: { $exists: false } };
  if (state !== undefined) {
    if (!STATES.includes(state)) return fail(res, 400, `state is one of: ${STATES.join(", ")}`);
    filter.state = state;
  }
  if (roll !== undefined) {
    filter.roll = Number(roll);
    if (!Number.isInteger(filter.roll)) return fail(res, 400, "roll must be a whole number");
  }
  if (after !== undefined) {
    if (!ObjectId.isValid(after)) return fail(res, 400, "after is not an id");
    filter._id = { $lt: new ObjectId(after) };
  }

  // One more than the page needs: if it comes, there is a next page.
  const found = await leaves.find(filter).sort({ _id: -1 }).limit(PAGE + 1).toArray();
  const items = found.slice(0, PAGE).map(shown);
  res.json({ items, next: found.length > PAGE ? items.at(-1).id : null });
});

app.get("/leaves/:id", async (req, res) => {
  const leave = await leaves.findOne(here(req.params.id));
  if (!leave) return fail(res, 404, "There is no such application");
  res.json(shown(leave));
});

app.patch("/leaves/:id", async (req, res) => {
  const { to, reason } = req.body ?? {};
  const changes = {};
  if (to !== undefined) changes.to = to;
  if (reason !== undefined) changes.reason = reason;
  if (Object.keys(changes).length === 0) return fail(res, 400, "Send to, reason or both");
  if ("to" in changes && !isDay(to)) return fail(res, 400, "to must be a day");
  if ("reason" in changes && !isText(reason)) return fail(res, 400, "reason must be text");

  if ("to" in changes) {
    const leave = await leaves.findOne(here(req.params.id));
    if (leave && to < leave.from) return fail(res, 400, "to must not be before from");
  }
  await changeWaiting(res, req.params.id, changes);
});

app.post("/leaves/:id/decision", async (req, res) => {
  const { decision } = req.body ?? {};
  if (decision !== "granted" && decision !== "refused") return fail(res, 400, "decision is granted or refused");
  await changeWaiting(res, req.params.id, { state: decision });
});

app.delete("/leaves/:id", async (req, res) => {
  const { matchedCount } = await leaves.updateOne(here(req.params.id), { $set: { withdrawnOn: new Date() } });
  if (matchedCount === 0) return fail(res, 404, "There is no such application");
  res.status(204).end();
});

app.use((err, req, res, next) => {
  if (err.status === 400) return fail(res, 400, "The body is not JSON");
  console.error(err);
  fail(res, 500, "Something went wrong");
});

app.listen(process.env.PORT, () => console.log("The leave desk is open"));
