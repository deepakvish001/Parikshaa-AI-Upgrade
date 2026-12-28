import { readFile } from "node:fs/promises";
import express from "express";

const app = express();
const priceLists = JSON.parse(await readFile("price-lists.json", "utf8"));

app.get("/price-lists", (req, res) => {
  res.json(priceLists.map(({ id, name }) => ({ id, name })));
});

app.get("/price-lists/:id/download", (req, res) => {
  const list = priceLists.find((l) => l.id === req.params.id);
  if (!list) return res.status(404).json({ error: "No such price list" });

  const headers = { "Content-Disposition": `attachment; filename="${list.name}"` };
  res.sendFile(list.file, { root: "lists", headers }, (err) => {
    if (!err || res.headersSent) return;
    res.status(404).json({ error: "The file is missing" });
  });
});

app.listen(process.env.PORT, () => console.log("Price lists are ready"));
