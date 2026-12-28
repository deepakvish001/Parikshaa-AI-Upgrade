import { Router } from "express";

// The help desk's routes. Some of the things behind them are broken today.
export const helpDesk = Router();

const refusal = (status, message) => Object.assign(new Error(message), { status });

const waterPoints = [
  { id: 1, place: "Behind the long jump pit" },
  { id: 2, place: "Gate 3, near the first aid tent" },
];
const doctorsByHour = { 9: { name: "Dr Ibemhal Devi" }, 14: { name: "Dr Yusuf Lakdawala" } };

helpDesk.get("/water-points", (req, res) => {
  res.json(waterPoints);
});

helpDesk.get("/water-points/:id", (req, res) => {
  const point = waterPoints.find((p) => String(p.id) === req.params.id);
  if (point === undefined) throw refusal(404, `There is no water point ${req.params.id}`);
  res.json(point);
});

helpDesk.get("/doctors/now", (req, res) => {
  const shift = "lunch";
  res.json({ doctor: doctorsByHour[shift].name });
});

helpDesk.post("/complaints", async (req, res) => {
  if (typeof req.body?.text !== "string") throw refusal(400, "Write your complaint in the field text");
  try {
    await saveComplaint(req.body.text);
  } catch (error) {
    throw new Error("Could not save the complaint", { cause: error });
  }
  res.status(201).json({ saved: true });
});

helpDesk.get("/shuttle", async (req, res) => {
  res.json(await shuttleBoard());
});

helpDesk.get("/loudspeakers", async (req, res) => {
  res.json(await loudspeakerBox());
});

helpDesk.get("/weather", async (req, res) => {
  res.json(await weatherPost());
});

async function saveComplaint(text) {
  throw new Error("Disk full: /srv/meet/complaints.txt");
}

// Old devices, each with its own idea of an error.
const shuttleBoard = () => Promise.reject("Shuttle board: cable pulled out");
const loudspeakerBox = () => Promise.reject({ device: "loudspeaker 3", reason: "amplifier too hot" });
const weatherPost = () => Promise.reject(null);
