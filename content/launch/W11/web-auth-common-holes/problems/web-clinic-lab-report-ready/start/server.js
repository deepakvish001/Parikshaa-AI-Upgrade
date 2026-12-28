import express from "express";
import { mountBench } from "./bench.js";
import { fetchReport } from "./report-file.js";
import { isFromLab } from "./signature.js";

const reports = new Map(); // message id -> { patient, text }

const app = express();
app.use(express.raw({ type: () => true })); // the body as it came, byte for byte
app.use((req, res, next) => {
  req.rawBody = req.body ?? Buffer.alloc(0);
  next();
});

app.post("/lab/report-ready", async (req, res) => {
  if (!isFromLab(req.rawBody, req.get("X-Lab-Signature"))) return res.status(401).json({ error: "Not from the lab" });
  const { id, patient, url } = JSON.parse(req.rawBody);
  if (reports.has(id)) return res.json({ stored: false }); // the lab sends a message again if it is not sure
  const text = await fetchReport(url);
  reports.set(id, { patient, text });
  res.status(201).json({ stored: true });
});

mountBench(app, reports);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status ?? 500).json({ error: err.status ? err.message : "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
