import express from "express";

const app = express();

app.get("/seats", (req, res) => {
  res.json({ free: [], taken: [] });
});

// The seats, and the other three requests, are yours.

app.listen(process.env.PORT, () => console.log("The reading room is open"));
