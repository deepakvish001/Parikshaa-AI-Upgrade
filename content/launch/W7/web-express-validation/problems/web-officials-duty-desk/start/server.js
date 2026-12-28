import express from "express";
import { changeQuery, idParams, listQuery, newOfficial, officialChange } from "./schemas.js";
import { add, all, find, replace } from "./store.js";
import { validate } from "./validate.js";

const app = express();
app.use(express.json());

app.get("/officials", validate({ query: listQuery }), (req, res) => {
  const { role, active } = req.valid.query;
  const list = all()
    .filter((official) => role === undefined || official.role === role)
    .filter((official) => active === undefined || official.active === active);
  res.json(list);
});

app.post("/officials", validate({ body: newOfficial }), (req, res) => {
  res.status(201).json(add(req.valid.body));
});

app.patch("/officials/:id", validate({ params: idParams, query: changeQuery, body: officialChange }), (req, res) => {
  const { params, query, body } = req.valid;
  const official = find(params.id);
  if (official === undefined) return res.status(404).json({ error: "No such official" });
  const changed = { ...official, ...body };
  if (!query.preview) replace(changed);
  res.json(changed);
});

app.listen(process.env.PORT, () => console.log("The duty desk is open"));
