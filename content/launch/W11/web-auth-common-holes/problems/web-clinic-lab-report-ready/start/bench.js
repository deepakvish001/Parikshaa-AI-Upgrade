import { createHmac } from "node:crypto";
import { asked } from "./network.js";

// Only for this exercise: plays the lab's side, and shows what our server has asked and kept.
export function mountBench(app, reports) {
  app.post("/bench/sign", (req, res) => {
    res.json({ signature: createHmac("sha256", req.query.with).update(req.rawBody).digest("hex") });
  });
  app.get("/bench/asked", (req, res) => res.json(asked));
  app.get("/bench/reports", (req, res) => res.json([...reports.values()]));
}
