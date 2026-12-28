import express from "express";
import { createPass, getPass, listPasses, pausePass } from "./passes.js";

const app = express();
app.use(express.json());

// Version 1, as the phones know it.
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

const v2 = express.Router();
v2.post("/passes", (req, res) => res.status(201).json(createPass(req.body)));
v2.get("/passes", (req, res) => res.json(listPasses()));
v2.get("/passes/:id", (req, res) => res.json(getPass(req.params.id)));
v2.post("/passes/:id/pause", (req, res) => res.json(pausePass(req.params.id)));

app.use("/v1", v1);
app.use("/v2", v2);

const STATUS = { bad_pass: 400, not_found: 404 };
app.use("/v1", (err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  res.status(500).json({ error: "Something went wrong" });
});
app.use("/v2", (err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { code: "bad_json", message: "The body is not JSON" } });
  }
  res.status(STATUS[err.code] ?? 500).json({ error: { code: err.code, message: err.message } });
});

app.listen(process.env.PORT, () => console.log("The pass counter is open"));
