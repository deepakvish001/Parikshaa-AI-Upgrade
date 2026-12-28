import express from "express";

const app = express();

const SEATS = Number(process.env.SEATS);

// Seat numbers in the order in which the readers sat down: the first one gets up first.
let taken = [];

function freeSeats() {
  const free = [];
  for (let seat = 1; seat <= SEATS; seat += 1) {
    if (!taken.includes(seat)) free.push(seat);
  }
  return free;
}

app.get("/seats", (req, res) => {
  res.json({ free: freeSeats(), taken });
});

app.post("/seats/take", (req, res) => {
  const free = freeSeats();
  if (free.length === 0) {
    return res.status(409).json({ error: "No seat is free" });
  }
  taken.push(free[0]);
  res.status(201).json({ seat: free[0] });
});

app.post("/seats/leave", (req, res) => {
  if (taken.length === 0) {
    return res.status(409).json({ error: "Nobody is sitting" });
  }
  res.json({ seat: taken.shift() });
});

app.delete("/seats", (req, res) => {
  taken = [];
  res.sendStatus(204);
});

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.listen(process.env.PORT, () => console.log("The reading room is open"));
