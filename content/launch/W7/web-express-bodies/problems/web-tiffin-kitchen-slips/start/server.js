import express from "express";

const app = express();

app.use(express.json());

// The bytes of each photo: photo 1 is at place 0.
const photos = [];

app.post("/slips", (req, res) => {
  const totals = {};
  for (const line of req.body.split("\n")) {
    const [area, tiffins] = line.split(":");
    totals[area] = Number(tiffins);
  }
  res.json(totals);
});

app.post("/photos", (req, res) => {
  photos.push(req.body);
  res.status(201).json({ id: photos.length, bytes: req.body.length });
});

app.get("/photos/:id", (req, res) => {
  const photo = photos[req.params.id - 1];
  if (photo === undefined) return res.status(404).json({ error: "No such photo" });
  res.send(photo);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
