import express from "express";
import { NEWS_URL, SEATS_URL } from "./offices.js";

const app = express();

// The JSON of an office, or an error that carries the status.
async function ask(url, options) {
  const answer = await fetch(url, options);
  if (answer.status !== 200) throw Object.assign(new Error(`Status ${answer.status}`), { status: answer.status });
  return answer.json();
}

app.get("/trips/:id", async (req, res) => {
  const { id } = req.params;
  const part = encodeURIComponent(id);
  // Both calls begin here.
  const seatsCall = ask(`${SEATS_URL}/trips/${part}`);
  const newsCall = ask(`${NEWS_URL}/trips/${part}`, { signal: AbortSignal.timeout(Number(process.env.NEWS_MS)) });

  let seats;
  try {
    seats = await seatsCall;
  } catch (error) {
    if (error.status === 404) return res.status(404).json({ error: "No such trip" });
    res.status(502).json({ error: "The seats office does not answer" });
    return;
  }
  try {
    res.json({ trip: id, seats, news: await newsCall, missing: [] });
  } catch {
    res.json({ trip: id, seats, news: null, missing: ["news"] });
  }
});

app.listen(process.env.PORT, () => console.log("The trip pages are open"));
