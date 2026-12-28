import { readFile } from "node:fs/promises";
import express from "express";

const app = express();

app.use("/wall", express.static("public"));

app.get("/stalls", async (req, res) => {
  const sellers = JSON.parse(await readFile("sellers.json", "utf8"));
  res.json(sellers.map(({ stall, name }) => ({ stall, name })));
});

app.get("/{*rest}", (req, res) => {
  res.status(404).json({ error: "Nothing here" });
});

app.listen(process.env.PORT, () => console.log("The wall is up"));
