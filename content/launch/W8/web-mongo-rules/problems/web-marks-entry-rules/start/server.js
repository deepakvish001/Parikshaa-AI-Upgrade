import express from "express";
import { MongoClient } from "mongodb";
import { checkEntry, makeRules, statusFor } from "./rules.js";

const db = new MongoClient(process.env.MONGO_URL).db();
const marks = db.collection("marks");
await makeRules(db);

const app = express();
app.use(express.json());

// The page where teachers type.
app.post("/marks", async (req, res) => {
  const wrong = checkEntry(req.body);
  if (wrong) return res.status(400).json(wrong);
  await marks.insertOne(req.body);
  res.status(201).json({ saved: true });
});

// The old import script. It knows nothing of our program and writes straight away.
app.post("/old-import", async (req, res) => {
  await marks.insertOne(req.body);
  res.status(201).json({ saved: true });
});

// A few more marks for one entry.
app.patch("/marks/:roll/:subject", async (req, res) => {
  const which = { roll: Number(req.params.roll), subject: req.params.subject };
  const { matchedCount } = await marks.updateOne(which, { $inc: { marks: req.body.add } });
  if (matchedCount === 0) return res.status(404).json({ error: "There is no such entry" });
  res.json({ saved: true });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  const status = statusFor(err);
  res.status(status).json({ error: status === 422 ? "The entry breaks a rule" : "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The marks desk is open"));
