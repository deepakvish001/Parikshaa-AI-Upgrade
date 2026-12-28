import express from "express";

// The whole server is this one thing: routes are added to it, then it listens.
const app = express();

app.get("/", (req, res) => {
  res.send("The library is closed");
});

// GET /hours and GET /fee are yours.

app.listen(process.env.PORT, () => console.log("The library is open"));
