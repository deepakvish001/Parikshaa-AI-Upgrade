import express from "express";

const PEOPLE = new Map([
  ["phone-of-asha", { name: "Asha", role: "customer" }],
  ["desk-of-meena", { name: "Meena", role: "staff" }],
]);

export function createApp() {
  const app = express();
  const claims = [];

  app.use((req, res, next) => {
    const token = req.get("authorization")?.replace("Bearer ", "");
    req.person = PEOPLE.get(token);
    if (req.person === undefined) return res.status(401).json({ error: "Who are you?" });
    next();
  });

  app.use(express.json());

  const staffOnly = (req, res, next) => {
    if (req.person.role !== "staff") return res.status(403).json({ error: "Only for staff" });
    next();
  };

  app.post("/claims", (req, res) => {
    const { slip, rupees } = req.body ?? {};
    if (!Number.isInteger(rupees) || rupees < 1 || rupees > 5000) {
      return res.status(400).json({ error: "rupees must be a whole number from 1 to 5000" });
    }
    const claim = { id: claims.length + 1, slip, rupees, status: "open" };
    claims.push(claim);
    res.status(201).json(claim);
  });

  app.get("/claims", staffOnly, (req, res) => {
    res.json(claims);
  });

  app.post("/claims/:id/pay", staffOnly, (req, res) => {
    const claim = claims.find(({ id }) => String(id) === req.params.id);
    if (claim === undefined) return res.status(404).json({ error: "No such claim" });
    claim.status = "paid";
    res.json(claim);
  });

  return app;
}
