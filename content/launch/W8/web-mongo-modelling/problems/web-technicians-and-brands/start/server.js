import { setTimeout as sleep } from "node:timers/promises";
import express from "express";
import { db, meter } from "./db.js";
import { way } from "./far.js";
import { readCard, renameBrand, takeOff, techniciansOf, train } from "./training.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

const orNone = (res, found) => (found ? res.json(found) : res.status(404).json({ error: "Not found" }));

app.get("/technicians/:id", async (req, res) => orNone(res, await readCard(req.params.id)));
app.get("/brands/:brand/technicians", async (req, res) => res.json(await techniciansOf(req.params.brand)));
// What several offices send within a moment goes on together.
let moment = null;
const together = () => (moment ??= sleep(40).then(() => (moment = null)));

app.put("/technicians/:id/brands/:brand", async (req, res) => {
  await together();
  orNone(res, await train(req.params.id, req.params.brand, req.body.since));
});
app.delete("/technicians/:id/brands/:brand", async (req, res) => orNone(res, await takeOff(req.params.id, req.params.brand)));
app.patch("/brands/:brand", async (req, res) => orNone(res, await renameBrand(req.params.brand, req.body.name)));

// Connections for all offices, open before the first request. From here on each answer of the database is on its way for a moment.
way.ms = 15;
await Promise.all(Array.from({ length: 5 }, () => db.command({ ping: 1 })));
app.listen(process.env.PORT, () => console.log("The training register is open"));
