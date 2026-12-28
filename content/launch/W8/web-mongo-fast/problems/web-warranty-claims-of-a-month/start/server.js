import express from "express";
import { writeClaims } from "./claims.js";
import { HEAD, lineOf } from "./csv.js";
import { fill } from "./data.js";
import { db, lineWritten, readMeter, startMeter } from "./db.js";

const app = express();

app.get("/claims.csv", async (req, res) => {
  startMeter();
  const out = {
    async write(claim) {
      if (!res.headersSent) res.type("text/csv").write(HEAD);
      await new Promise((gone) => res.write(lineOf(claim), gone));
      lineWritten();
    },
  };
  if ((await writeClaims(req.query.brand, String(req.query.month), out)) === false) return res.status(400).json({ error: "Which month? Write it as 2026-02" });
  return res.headersSent ? res.end() : res.type("text/csv").send(HEAD);
});
app.get("/meter", async (req, res) => res.json(await readMeter()));

await fill(db);
app.listen(process.env.PORT, () => console.log("The claims desk is open"));
