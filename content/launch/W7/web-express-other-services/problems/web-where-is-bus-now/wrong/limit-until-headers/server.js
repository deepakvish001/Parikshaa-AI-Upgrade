import express from "express";
import { GPS_URL } from "./gps-company.js";

const { GPS_KEY, TIMEOUT_MS, PORT } = process.env;
const app = express();

const isPlace = (found) =>
  typeof found?.lat === "number" && typeof found.lng === "number" && typeof found.at === "string";

app.get("/buses/:no/place", async (req, res) => {
  const { no } = req.params;
  const problem = () => res.status(502).json({ error: "The GPS company has a problem" });
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), Number(TIMEOUT_MS));
  try {
    const answer = await fetch(`${GPS_URL}/vehicles/${encodeURIComponent(no)}`, {
      headers: { "X-Api-Key": GPS_KEY },
      signal: stop.signal,
    });
    clearTimeout(timer);
    if (answer.status === 404) return res.status(404).json({ error: "No such bus" });
    if (answer.status !== 200) {
      // Their status is enough for our log. Their text may hold our key.
      console.error(`GPS company: status ${answer.status} for bus ${no}`);
      return problem();
    }
    const found = await answer.json();
    if (!isPlace(found)) return problem();
    res.json({ bus: no, lat: found.lat, lng: found.lng, seenAt: found.at });
  } catch (error) {
    if (error.name === "AbortError") return res.status(504).json({ error: "The GPS company is late" });
    console.error(`GPS company: ${error.name} for bus ${no}`);
    problem();
  }
});

app.listen(PORT, () => console.log("The bus board is on"));
