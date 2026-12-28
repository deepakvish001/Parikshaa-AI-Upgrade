import express from "express";

const app = express();

// Outside the routes, so all requests share it. A new start of the server begins at 0 again.
let visitors = 0;

app.get("/visitors", (req, res) => {
  res.json({ count: visitors });
});

app.post("/visitors", (req, res) => {
  let visitors = 0;
  visitors += 1;
  res.status(201).json({ count: visitors });
});

app.listen(process.env.PORT, () => console.log("The door is open"));
