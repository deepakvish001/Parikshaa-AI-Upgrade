import express from "express";

const app = express();

const SEATS = Number(process.env.SEATS);

function allSeats() {
  return Array.from({ length: SEATS }, (_, i) => i + 1);
}

let free = allSeats();
let taken = [];

app.get("/seats", (req, res) => {
  res.json({ free, taken });
});

app.post("/seats/take", (req, res) => {
  if (free.length === 0) {
    return res.status(409).json({ error: "No seat is free" });
  }
  const seat = free.shift();
  taken.push(seat);
  res.status(201).json({ seat });
});

app.post("/seats/leave", (req, res) => {
  if (taken.length === 0) {
    return res.status(409).json({ error: "Nobody is sitting" });
  }
  const seat = taken.shift();
  free.push(seat);
  free.sort();
  res.json({ seat });
});

app.delete("/seats", (req, res) => {
  free = allSeats();
  taken = [];
  res.sendStatus(204);
});

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.listen(process.env.PORT, () => console.log("The reading room is open"));
