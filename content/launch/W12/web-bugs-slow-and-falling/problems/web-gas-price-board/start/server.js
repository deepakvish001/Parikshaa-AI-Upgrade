import express from "express";
import { bookings } from "./routes/bookings.js";
import { ops } from "./routes/ops.js";
import { currentPrices } from "./prices.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.get("/api/prices", async (req, res) => {
  const prices = await currentPrices();
  if (!prices) return res.status(503).json({ error: "The company has not told us a price yet" });
  res.json(prices);
});

app.use("/api/bookings", bookings);
app.use("/ops", ops);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Gas is open"));
