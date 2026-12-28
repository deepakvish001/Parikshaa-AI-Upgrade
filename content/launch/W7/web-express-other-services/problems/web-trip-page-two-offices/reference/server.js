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
  const [seats, news] = await Promise.allSettled([
    ask(`${SEATS_URL}/trips/${part}`),
    ask(`${NEWS_URL}/trips/${part}`, { signal: AbortSignal.timeout(Number(process.env.NEWS_MS)) }),
  ]);

  // Without the seats there is no page.
  if (seats.status === "rejected") {
    if (seats.reason.status === 404) return res.status(404).json({ error: "No such trip" });
    return res.status(502).json({ error: "The seats office does not answer" });
  }

  // Without the news there is one, and it says what is missing.
  const hasNews = news.status === "fulfilled";
  res.json({
    trip: id,
    seats: seats.value,
    news: hasNews ? news.value : null,
    missing: hasNews ? [] : ["news"],
  });
});

app.listen(process.env.PORT, () => console.log("The trip pages are open"));
