import express from "express";

const app = express();

app.get("/shelf", (req, res) => {
  res.json([
    { title: "Godan", author: "Premchand", copies: 3 },
    { title: "Wings of Fire", author: "A. P. J. Abdul Kalam", copies: 2 },
    { title: "Malgudi Days", author: "R. K. Narayan", copies: 1 },
  ]);
});

app.get("/timings", (req, res) => {
  res.json({ opens: "08:00", closes: "20:00", closedOn: "Monday" });
});

app.get("/new-books", (req, res) => {
  res.json([]);
});

app.listen(process.env.PORT, () => console.log("The library is open"));
