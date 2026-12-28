import express from "express";
import { meter } from "./db.js";
import { addJob, listJobs, moveJobs, readJob, setPhone } from "./store.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

const numberOf = (text) => (text === undefined ? undefined : Number(text));

app.get("/jobs", async (req, res) => res.json(await listJobs(req.query.kind, numberOf(req.query.minWatts))));
app.get("/jobs/:no", async (req, res) => res.json(await readJob(req.params.no)));
app.post("/jobs", async (req, res) => res.status(201).json(await addJob(req.body)));
app.put("/jobs/:no/phone", async (req, res) => res.json(await setPhone(req.params.no, req.body.phone)));
app.post("/move", async (req, res) => res.json(await moveJobs(Number(req.query.limit))));

app.use((error, req, res, next) => {
  if (!error.status) console.error(error);
  res.status(error.status ?? 500).json({ error: error.message });
});

app.listen(process.env.PORT, () => console.log("The register is open"));
