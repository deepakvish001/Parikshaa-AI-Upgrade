import express from "express";
import { getFare, setFare } from "./fares.js";

const app = express();
app.use(express.json());

const show = ({ route, farePaise }) => ({ route, fare: farePaise / 100 });

app.param("route", (req, res, next, route) => {
  if (getFare(route) === undefined) return res.status(404).json({ error: "No such route" });
  next();
});

app.get("/fares/:route", (req, res) => {
  res.json(show(getFare(req.params.route)));
});

app.put("/fares/:route", (req, res) => {
  const { fare } = req.body;
  if (!(fare > 0)) return res.status(400).json({ error: "Send a fare" });
  res.json(show(setFare(req.params.route, Math.round(fare * 100))));
});

// GET /old-callers, and both steps, are yours.

app.listen(process.env.PORT, () => console.log("The fare office is open"));
