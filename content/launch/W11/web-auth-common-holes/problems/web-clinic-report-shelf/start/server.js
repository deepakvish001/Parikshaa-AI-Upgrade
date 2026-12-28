import express from "express";
import { reports } from "./reports.js";

// Who holds which key. (How to log in safely is another chapter.)
const PATIENTS = new Map([
  ["asha-key", { id: "p1", name: "Asha Kulkarni" }],
  ["ravi-key", { id: "p2", name: "Ravi Menon" }],
  ["leela-key", { id: "p12", name: "Leela Das" }],
]);

const app = express();

app.use("/reports", (req, res, next) => {
  req.patient = PATIENTS.get(req.get("authorization")?.replace("Bearer ", ""));
  if (!req.patient) return res.status(401).json({ error: "Please log in" });
  next();
});

app.use(reports);

app.use((err, req, res, next) => {
  console.error(err);
  if (!res.headersSent) res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
