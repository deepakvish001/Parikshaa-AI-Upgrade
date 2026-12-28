import express from "express";

const app = express();
app.use(express.json());

// Version 1, as the phones know it. It still keeps its passes here, not in passes.js.
const v1 = express.Router();
const passes = [];

v1.post("/passes", (req, res) => {
  const { name, zone, price } = req.body;
  if (!name || !["A", "B", "C"].includes(zone) || !(price > 0)) {
    return res.status(400).json({ error: "A pass needs a name, a zone and a price" });
  }
  const pass = { id: passes.length + 1, name, zone, price, active: true };
  passes.push(pass);
  res.status(201).json(pass);
});

v1.get("/passes", (req, res) => res.json(passes));

v1.get("/passes/:id", (req, res) => {
  const pass = passes.find((each) => String(each.id) === req.params.id);
  if (pass === undefined) return res.status(404).json({ error: "No such pass" });
  res.json(pass);
});

app.use("/v1", v1);

app.listen(process.env.PORT, () => console.log("The pass counter is open"));
