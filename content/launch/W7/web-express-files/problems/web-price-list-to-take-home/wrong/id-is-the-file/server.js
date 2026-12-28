import { readFile } from "node:fs/promises";
import express from "express";

const app = express();
const priceLists = JSON.parse(await readFile("price-lists.json", "utf8"));

app.get("/price-lists", (req, res) => {
  res.json(priceLists.map(({ id, name }) => ({ id, name })));
});

app.get("/price-lists/:id/download", (req, res, next) => {
  const list = priceLists.find((l) => l.id === req.params.id);
  if (!list) return res.status(404).json({ error: "No such price list" });

  res.download(`${list.id}-2026.txt`, list.name, { root: "lists" }, (err) => {
    if (!err) return;
    if (res.headersSent) return next(err); // The caller went away half way: nothing is left to answer.
    console.error(err);
    if (err.status === 404) return res.status(404).json({ error: "The file is missing" });
    next(err);
  });
});

app.listen(process.env.PORT, () => console.log("Price lists are ready"));
