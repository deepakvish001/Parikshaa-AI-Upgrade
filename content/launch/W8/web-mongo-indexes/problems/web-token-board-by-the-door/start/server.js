import express from "express";
import { board, prepare } from "./board.js";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";

await fill(db);
await prepare();

const app = express();
app.use(express.json());

app.get("/board", async (req, res) => {
  startMeter();
  res.json(await board());
});
app.get("/meter", async (req, res) => {
  const { looked, queries } = await readMeter();
  res.json({
    keys: queries.reduce((sum, query) => sum + query.keys, 0),
    looked,
    sortInMemory: queries.some(({ stages }) => stages.includes("SORT")),
  });
});

const change = async (res, no, set) => {
  const { matchedCount } = await db.collection("jobs").updateOne({ _id: no }, { $set: set });
  res.status(matchedCount === 1 ? 204 : 404).end();
};
app.post("/jobs/:no/shelf", (req, res) => change(res, req.params.no, { status: "ready", shelf: String(req.body.shelf) }));
app.post("/jobs/:no/given", (req, res) => change(res, req.params.no, { status: "given back" }));

app.listen(process.env.PORT, () => console.log("The screen by the door is on"));
