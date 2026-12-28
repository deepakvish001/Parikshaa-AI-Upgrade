import express from "express";

export const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ stall: "Ravi Book Corner" });
});

// Serve the routes of books.js at /books.
