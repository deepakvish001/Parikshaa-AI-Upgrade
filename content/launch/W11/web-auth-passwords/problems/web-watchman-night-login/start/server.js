import { readFileSync } from "node:fs";
import express from "express";
import { matches } from "./check.js";

const guards = JSON.parse(readFileSync("guards.json", "utf8"));
const app = express();
app.use(express.json());

app.post("/login", async (req, res) => {
  const { badge, password } = req.body ?? {};
  if (typeof badge !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Send badge and password" });
  }
  const guard = guards.find((one) => one.badge === badge);
  if (!guard || !(await matches(password, guard.kept))) {
    return res.status(401).json({ error: "Wrong badge or password" });
  }
  res.json({ badge: guard.badge, name: guard.name });
});

app.listen(process.env.PORT, () => console.log("The night desk is open"));
