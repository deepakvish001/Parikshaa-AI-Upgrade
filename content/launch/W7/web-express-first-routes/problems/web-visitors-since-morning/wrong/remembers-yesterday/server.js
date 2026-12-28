import { existsSync, readFileSync, writeFileSync } from "node:fs";
import express from "express";

const app = express();

let visitors = existsSync("visitors.txt") ? Number(readFileSync("visitors.txt", "utf8")) : 0;

app.get("/visitors", (req, res) => {
  res.json({ count: visitors });
});

app.post("/visitors", (req, res) => {
  visitors += 1;
  writeFileSync("visitors.txt", String(visitors));
  res.status(201).json({ count: visitors });
});

app.listen(process.env.PORT, () => console.log("The door is open"));
