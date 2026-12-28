import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { page } from "./pages.js";

const closed = db.collection("closed");
const app = express();
app.use(express.json());

app.get("/old", async (req, res) => {
  const answer = await page(req.query.after);
  return answer ? res.json(answer) : res.status(400).json({ error: "This is not a cursor of ours" });
});

// A job is closed at the counter.
app.post("/closed", async (req, res) => {
  await closed.insertOne({ ...req.body, closedOn: new Date(req.body.closedOn) });
  res.sendStatus(201);
});

// Turns all pages, and stops after 200 if they never end. Asks what every tenth page cost, and the last.
app.get("/walk", async (req, res) => {
  const seen = [];
  let [pages, mostKeys, mostLooked, after] = [0, 0, 0];
  do {
    startMeter();
    const { jobs, next } = await page(after);
    seen.push(...jobs);
    pages++;
    if (pages % 10 === 0 || next === null) {
      const { queries, looked } = await readMeter();
      mostKeys = Math.max(mostKeys, queries.reduce((sum, { keys }) => sum + keys, 0));
      mostLooked = Math.max(mostLooked, looked);
    }
    after = next;
  } while (after !== null && pages < 200);

  const different = new Set(seen.map(({ _id }) => _id)).size;
  res.json({
    pages,
    jobs: seen.length,
    missed: (await closed.countDocuments()) - different,
    twice: seen.length - different,
    inOrder: seen.every((job, i) => i === 0 || seen[i - 1].closedOn - job.closedOn > 0 || (seen[i - 1].closedOn - job.closedOn === 0 && seen[i - 1]._id > job._id)),
    mostKeys,
    mostLooked,
  });
});

await fill(closed, Number(process.env.JOBS));
app.listen(process.env.PORT, () => console.log("The register is open"));
