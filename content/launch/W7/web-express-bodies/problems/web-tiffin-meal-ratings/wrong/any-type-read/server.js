import express from "express";

const app = express();
app.use(express.json({ type: "*/*" }));

const ratings = [];

app.get("/ratings", (req, res) => {
  res.json(ratings);
});

app.post("/ratings", (req, res) => {
  if (!req.body) return res.status(400).json({ error: "Send the rating as JSON" });
  const { stars, note } = req.body;
  const rating = { stars, note };
  ratings.push(rating);
  res.status(201).json(rating);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
