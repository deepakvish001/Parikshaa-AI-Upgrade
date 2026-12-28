import express from "express";
import { countClients } from "./driver.js";
import { bookings } from "./routes/bookings.js";
import { consumers } from "./routes/consumers.js";
import { godown } from "./routes/godown.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.use("/api/consumers", consumers);
app.use("/api/bookings", bookings);
app.use("/api/godown", godown);
app.get("/ops/clients", (req, res) => res.json(countClients()));

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : err.message });
});

app.listen(process.env.PORT, () => console.log("The counter is open"));
