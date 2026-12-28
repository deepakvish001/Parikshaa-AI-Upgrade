import express from "express";
import { findHeat } from "./heats.js";

const app = express();
app.use(express.json());

const refuse = (res, status, error) => res.status(status).json({ error });

// What a PATCH may turn each status into. Nothing follows finished or cancelled.
const next = { planned: "running", running: "finished" };
const words = ["planned", "running", "finished", "cancelled"];

const cancellations = new Map(); // from the heat's id to { heat, reason }

function knownHeat(req, res, go) {
  const heat = findHeat(req.params.id);
  if (heat === undefined) return refuse(res, 404, "No such heat");
  res.locals.heat = heat;
  go();
}

app.get("/heats/:id", knownHeat, (req, res) => {
  res.json(res.locals.heat);
});

app.patch("/heats/:id", knownHeat, (req, res) => {
  const { heat } = res.locals;
  const status = req.body?.status;
  if (!words.includes(status)) return refuse(res, 400, `Send a status: ${words.join(", ")}`);
  if (status !== heat.status && status !== next[heat.status] && !(status === "cancelled" && next[heat.status])) {
    return refuse(res, 409, `A ${heat.status} heat cannot become ${status}`);
  }
  heat.status = status;
  res.json(heat);
});

app.post("/heats/:id/cancellation", knownHeat, (req, res) => {
  const { heat } = res.locals;
  const reason = req.body?.reason;
  if (typeof reason !== "string" || reason.trim() === "") return refuse(res, 400, "Say why the heat is called off");
  if (next[heat.status] === undefined) return refuse(res, 409, `This heat is ${heat.status} already`);
  heat.status = "cancelled";
  const cancellation = { heat: heat.id, reason };
  cancellations.set(heat.id, cancellation);
  res.status(201).location(`/heats/${heat.id}/cancellation`).json(cancellation);
});

app.get("/heats/:id/cancellation", knownHeat, (req, res) => {
  const cancellation = cancellations.get(res.locals.heat.id);
  if (cancellation === undefined) return refuse(res, 404, "This heat was not called off");
  res.json(cancellation);
});

app.listen(process.env.PORT, () => console.log("The track office is open"));
