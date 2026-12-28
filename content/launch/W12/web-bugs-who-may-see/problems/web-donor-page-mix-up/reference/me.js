import { Router } from "express";
import { giftsOf } from "./ledger.js";

const me = Router();

me.use((req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  if (req.person === undefined) return res.status(401).json({ error: "Please sign in" });
  next();
});

/** The year of the tax office: from April to March, "2026-27". */
function taxYear(date) {
  const [year, month] = date.split("-").map(Number);
  const first = month >= 4 ? year : year - 1;
  return `${first}-${String(first + 1).slice(2)}`;
}

const sum = (gifts) => gifts.reduce((total, gift) => total + gift.amount, 0);

me.get("/donations", async (req, res) => {
  const { id, name, pan } = req.person;
  const gifts = await giftsOf(id);
  res.json({ name, pan, total: sum(gifts), gifts: gifts.map(({ date, amount, purpose }) => ({ date, amount, purpose })) });
});

me.get("/certificate/:year", async (req, res) => {
  const { id, name, pan } = req.person;
  const { year } = req.params;
  const gifts = (await giftsOf(id)).filter((gift) => taxYear(gift.date) === year);
  if (gifts.length === 0) return res.status(404).json({ error: "No gifts in this year" });
  res.json({ name, pan, year, total: sum(gifts) });
});

export default me;
