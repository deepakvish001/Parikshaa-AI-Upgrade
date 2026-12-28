import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the reading room");
});

app.get("/corners", (req, res) => {
  res.json(["newspapers", "children", "exam books"]);
});

// POST /bell, and the answer for every other address, are yours.

app.listen(process.env.PORT, () => console.log("The reading room is open"));
