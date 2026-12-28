import express from "express";
import { allowPages } from "./cors.js";
import { slotsOn } from "./slots.js";

const app = express();
app.use(allowPages);

app.get("/slots", (req, res) => {
  const { day } = req.query;
  if (typeof day !== "string" || !/^\d{4}-\d\d-\d\d$/.test(day)) return res.status(400).json({ error: "Which day? Write ?day=2027-01-12" });
  res.json({ day, slots: slotsOn(day) });
});

app.listen(process.env.PORT, () => console.log("The slots are up"));
