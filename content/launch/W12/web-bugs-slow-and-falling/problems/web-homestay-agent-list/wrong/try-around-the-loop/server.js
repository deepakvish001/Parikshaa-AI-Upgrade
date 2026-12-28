import express from "express";
import { allBookings } from "./bookings.js";
import { addList } from "./lists.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/api/bookings", (req, res) => {
  res.json(allBookings());
});

app.post("/api/lists", (req, res) => {
  const { agent, rows } = req.body ?? {};
  if (typeof agent !== "string" || agent.trim() === "" || !Array.isArray(rows)) {
    return res.status(400).json({ error: "Please send the agent's name and a list of rows" });
  }
  addList(agent.trim(), rows, (result) => res.json(result));
});

app.listen(process.env.PORT, () => console.log("Deodar House is open"));
