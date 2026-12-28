import express from "express";

const app = express();
app.use(express.json());

const ratings = [];

app.get("/ratings", (req, res) => {
  res.json(ratings);
});

app.post("/ratings", (req, res) => {
  const { stars, note } = req.body ?? {};
  const rating = { stars, note };
  ratings.push(rating);
  res.status(201).json(rating);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
