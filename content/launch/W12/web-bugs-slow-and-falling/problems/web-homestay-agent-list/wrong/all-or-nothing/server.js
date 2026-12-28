import express from "express";
import { allBookings } from "./bookings.js";
import { isDay } from "./days.js";
import { addList } from "./lists.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/api/bookings", (req, res) => {
  res.json(allBookings());
});

app.post("/api/lists", async (req, res) => {
  const { agent, rows } = req.body ?? {};
  if (typeof agent !== "string" || agent.trim() === "" || !Array.isArray(rows)) {
    return res.status(400).json({ error: "Please send the agent's name and a list of rows" });
  }
  if (rows.some((row) => !isDay(row?.from))) {
    return res.status(400).json({ error: "There is a date in this list that is not right" });
  }
  res.json(await addList(agent.trim(), rows));
});

app.listen(process.env.PORT, () => console.log("Deodar House is open"));
