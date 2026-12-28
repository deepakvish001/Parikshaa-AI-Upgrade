import { readFile } from "node:fs/promises";
import express from "express";

const app = express();

// The page and the posters are to be at /wall. For now the whole project is handed out.
app.use(express.static("."));

app.get("/stalls", async (req, res) => {
  const sellers = JSON.parse(await readFile("sellers.json", "utf8"));
  res.json(sellers.map(({ stall, name }) => ({ stall, name })));
});

app.listen(process.env.PORT, () => console.log("The wall is up"));
