import { randomInt } from "node:crypto";
import express from "express";
import { now } from "./clock.js";
import { load, save } from "./store.js";

// This server is the only one that writes the file, so the links are read once and kept here.
const byCode = new Map((await load()).map((link) => [link.code, link]));

// One save at a time. All who change something while a save is running share the next one.
let running = Promise.resolve();
let waiting = null;
function saved() {
  waiting ??= running
    .catch(() => {})
    .then(() => {
      waiting = null;
      running = save([...byCode.values()]);
      return running;
    });
  return waiting;
}

export const links = express.Router();

const LIMIT = 5;
const MINUTE = 60_000;
const sent = new Map(); // key: when its minute began, and how many came since

function limited(req, res, next) {
  const key = req.get("X-Key");
  if (!key) return res.status(401).json({ error: "X-Key is missing" });

  let minute = sent.get(key);
  if (!minute || now() - minute.from >= MINUTE) minute = { from: now(), count: 0 };
  if (minute.count >= LIMIT) {
    const seconds = Math.ceil((minute.from + MINUTE - now()) / 1000);
    return res.status(429).set("Retry-After", String(seconds)).json({ error: "Too many links, wait a little" });
  }
  minute.count += 1;
  sent.set(key, minute);
  next();
}

links.post("/links", limited, express.json(), async (req, res) => {
  const { url, stop } = req.body ?? {};
  if (!isWebAddress(url)) return res.status(400).json({ error: "url must be an http or https address" });
  if (typeof stop !== "string" || stop.trim() === "") return res.status(400).json({ error: "stop is missing" });

  const link = { code: newCode(), url, stop, visits: 0 };
  byCode.set(link.code, link);
  await saved();
  res.status(201).location(`/links/${link.code}`).json(link);
});

links.get("/links/:code", (req, res) => {
  const link = byCode.get(req.params.code);
  if (!link) return res.status(404).json({ error: "No such link" });
  res.json(link);
});

links.get("/:code", async (req, res) => {
  const link = byCode.get(req.params.code);
  if (!link) return res.status(404).json({ error: "No such link" });
  link.visits += 1;
  await saved();
  res.redirect(302, link.url);
});

links.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  next(err);
});

function isWebAddress(text) {
  return typeof text === "string" && URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol);
}

function newCode() {
  const letters = "abcdefghijklmnopqrstuvwxyz0123456789";
  const code = Array.from({ length: 6 }, () => letters[randomInt(letters.length)]).join("");
  return byCode.has(code) ? newCode() : code;
}
