import cookieParser from "cookie-parser";
import express from "express";
import { z } from "zod";
import { load, save } from "./store.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser(process.env.COOKIE_SECRET));

app.post("/login", (req, res) => {
  if (req.body?.pin !== process.env.DESK_PIN) return res.status(401).json({ error: "Wrong pin" });
  res.cookie("desk", "staff", { signed: true, httpOnly: true, sameSite: "lax" });
  res.status(204).end();
});

app.get("/items", async (req, res) => {
  res.json(await load());
});

// POST /items, POST /items/:id/claim, the log and the errors are yours.

app.listen(process.env.PORT, () => console.log("The desk is open"));
