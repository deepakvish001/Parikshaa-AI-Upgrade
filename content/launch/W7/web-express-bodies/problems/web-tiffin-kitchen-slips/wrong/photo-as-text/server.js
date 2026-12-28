import express from "express";

const app = express();

app.use(express.text({ type: ["text/plain", "image/png"], limit: "2mb" }));

// The bytes of each photo: photo 1 is at place 0.
const photos = [];

app.post("/slips", (req, res) => {
  const totals = {};
  for (const line of req.body.split("\n")) {
    if (line.trim() === "") continue;
    const [area, tiffins] = line.split(":").map((part) => part.trim());
    totals[area] = (totals[area] ?? 0) + Number(tiffins);
  }
  res.json(totals);
});

app.post("/photos", (req, res) => {
  const photo = Buffer.from(req.body);
  photos.push(photo);
  res.status(201).json({ id: photos.length, bytes: photo.length });
});

app.get("/photos/:id", (req, res) => {
  const photo = photos[req.params.id - 1];
  if (photo === undefined) return res.status(404).json({ error: "No such photo" });
  res.type("image/png").send(photo);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
