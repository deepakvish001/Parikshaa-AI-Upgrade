import express from "express";
import { portions } from "./portions.js";

const app = express();
const served = [];

const serve = (sabzi) => (req, res) => {
  const portion = { customer: req.get("X-Customer"), sabzi };
  served.push(portion);
  res.status(201).json(portion);
};

app.get("/served", (req, res) => {
  res.json(served);
});

app.post("/extra/bhindi", portions({ max: 2, of: "bhindi" }), serve("bhindi"));
app.post("/extra/usal", portions({ of: "usal" }), serve("usal"));
app.post("/extra/paneer", portions({ max: 0, of: "paneer" }), serve("paneer"));

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
