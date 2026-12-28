import cookieParser from "cookie-parser";
import express from "express";
import { checkPassword, nameOf } from "./guards.js";
import { practice } from "./practice.js";
import { findSession, startSession } from "./session.js";

const app = express();
app.use(express.json(), cookieParser());
app.use("/practice", practice);

const inside = ["Plumber for B-302", "Milk van"];

app.post("/login", async (req, res) => {
  const { badge, password, remember } = req.body ?? {};
  const guard = await checkPassword(badge, password);
  if (!guard) return res.status(401).json({ error: "Wrong badge or password" });
  startSession(res, guard.badge, remember === true);
  res.json(guard);
});

app.get("/inside", (req, res) => {
  const badge = findSession(req.cookies.sid);
  if (!badge) return res.status(401).json({ error: "Please log in" });
  res.json({ guard: nameOf(badge), inside });
});

app.listen(process.env.PORT, () => console.log("The guard room is open"));
