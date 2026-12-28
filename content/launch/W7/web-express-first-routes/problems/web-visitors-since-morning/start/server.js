import express from "express";

const app = express();

app.get("/visitors", (req, res) => {
  res.json({ count: 0 });
});

// POST /visitors is yours: one more visitor has come in.

app.listen(process.env.PORT, () => console.log("The door is open"));
