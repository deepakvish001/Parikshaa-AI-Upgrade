import express from "express";
import { createPass, getPass, listPasses, pausePass } from "./passes.js";

// One pass, two shapes. Everything a version says about a pass is said here.
const toV1 = ({ id, holder, zones, pricePaise, status }) => ({
  id,
  name: holder,
  zone: zones.length === 1 ? zones[0] : "MANY",
  price: pricePaise / 100,
  active: status === "active",
});
const toV2 = ({ id, holder, zones, pricePaise, status }) => ({ id, holder, zones, pricePaise, status });

const v1 = express.Router();
v1.post("/passes", (req, res) => {
  const { name, zone, price } = req.body ?? {};
  res.status(201).json(toV1(createPass({ holder: name, zones: [zone], pricePaise: Math.round(price * 100) })));
});
v1.get("/passes", (req, res) => res.json(listPasses().map(toV1)));
v1.get("/passes/:id", (req, res) => res.json(toV1(getPass(req.params.id))));

const v2 = express.Router();
v2.post("/passes", (req, res) => res.status(201).json(toV2(createPass(req.body ?? {}))));
v2.get("/passes", (req, res) => res.json(listPasses().map(toV2)));
v2.get("/passes/:id", (req, res) => res.json(toV2(getPass(req.params.id))));
v2.post("/passes/:id/pause", (req, res) => res.json(toV2(pausePass(req.params.id))));


const STATUS = { bad_pass: 400, not_found: 404 };
v1.use((err, req, res, next) => {
  if (!(err.code in STATUS)) return next(err);
  res.status(STATUS[err.code]).json({ error: err.message });
});
v2.use((err, req, res, next) => {
  if (!(err.code in STATUS)) return next(err);
  res.status(STATUS[err.code]).json({ error: { code: err.code, message: err.message } });
});

const app = express();
app.use(express.json());
app.use("/v1", v1);
app.use("/v2", v2);
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { code: "bad_json", message: "The body is not JSON" } });
  }
  console.error(err);
  res.status(500).json({ error: { code: "broken", message: "Something went wrong" } });
});

app.listen(process.env.PORT, () => console.log("The pass counter is open"));
