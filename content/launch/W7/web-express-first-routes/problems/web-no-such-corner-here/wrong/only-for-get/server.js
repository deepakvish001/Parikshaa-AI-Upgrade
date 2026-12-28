import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the reading room");
});

app.get("/corners", (req, res) => {
  res.json(["newspapers", "children", "exam books"]);
});

app.post("/bell", (req, res) => {
  res.sendStatus(202);
});

// Last of all: only a request that no route above has answered comes this far.
app.get("/{*rest}", (req, res) => {
  res.status(404).json({ error: "No such corner", method: req.method, path: req.path });
});

app.listen(process.env.PORT, () => console.log("The reading room is open"));
