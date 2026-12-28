import { readFile } from "node:fs/promises";
import express from "express";

const app = express();

const posters = ["index.html", "wall.css", "exam-guides.svg"];
app.get("/wall/", (req, res) => res.sendFile("index.html", { root: "public" }));
app.get("/wall/:file", (req, res, next) => {
  if (!posters.includes(req.params.file)) return next();
  res.sendFile(req.params.file, { root: "public" });
});

app.get("/stalls", async (req, res) => {
  const sellers = JSON.parse(await readFile("sellers.json", "utf8"));
  res.json(sellers.map(({ stall, name }) => ({ stall, name })));
});

app.use((req, res) => {
  res.status(404).json({ error: "Nothing here" });
});

app.listen(process.env.PORT, () => console.log("The wall is up"));
