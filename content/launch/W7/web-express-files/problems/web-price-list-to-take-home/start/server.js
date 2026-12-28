import { readFile } from "node:fs/promises";
import express from "express";

const app = express();
const priceLists = JSON.parse(await readFile("price-lists.json", "utf8"));

app.get("/price-lists", (req, res) => {
  res.json(priceLists.map(({ id, name }) => ({ id, name })));
});

// Opens in the browser under the name "download". It should be saved, under the list's own name.
app.get("/price-lists/:id/download", (req, res) => {
  res.sendFile("medical-2026.txt", { root: "lists" });
});

app.listen(process.env.PORT, () => console.log("Price lists are ready"));
