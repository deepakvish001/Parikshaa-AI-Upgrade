import { randomInt } from "node:crypto";
import express from "express";
import { now } from "./clock.js";
import { load, save } from "./store.js";

export const links = express.Router();

const LIMIT = 5;
const MINUTE = 60_000;
const sent = new Map(); // key: when its last requests came

function limited(req, res, next) {
  const key = req.get("X-Key");
  if (!key) return res.status(401).json({ error: "X-Key is missing" });

  const recent = (sent.get(key) ?? []).filter((at) => now() - at < MINUTE);
  if (recent.length >= LIMIT) {
    const seconds = Math.ceil((recent[0] + MINUTE - now()) / 1000);
    return res.status(429).set("Retry-After", String(seconds)).json({ error: "Too many links, wait a little" });
  }
  sent.set(key, [...recent, now()]);
  next();
}

links.post("/links", limited, express.json(), async (req, res) => {
  const { url, stop } = req.body ?? {};
  if (!isWebAddress(url)) return res.status(400).json({ error: "url must be an http or https address" });
  if (typeof stop !== "string" || stop.trim() === "") return res.status(400).json({ error: "stop is missing" });

  const all = await load();
  const link = { code: newCode(all), url, stop, visits: 0 };
  all.push(link);
  await save(all);
  res.status(201).location(`/links/${link.code}`).json(link);
});

links.get("/links/:code", async (req, res) => {
  const all = await load();
  const link = all.find((one) => one.code === req.params.code);
  if (!link) return res.status(404).json({ error: "No such link" });
  res.json(link);
});

links.get("/:code", async (req, res) => {
  const all = await load();
  const link = all.find((one) => one.code === req.params.code);
  if (!link) return res.status(404).json({ error: "No such link" });
  link.visits += 1;
  await save(all);
  res.redirect(302, link.url);
});

links.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  next(err);
});

function isWebAddress(text) {
  return typeof text === "string" && URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol);
}

function newCode(all) {
  const letters = "abcdefghijklmnopqrstuvwxyz0123456789";
  const code = Array.from({ length: 6 }, () => letters[randomInt(letters.length)]).join("");
  return all.some((one) => one.code === code) ? newCode(all) : code;
}
