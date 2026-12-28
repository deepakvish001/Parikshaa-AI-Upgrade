import express from "express";
import { setBooksRight } from "./hall.js";
import { bookings } from "./routes/bookings.js";
import { sittings } from "./routes/sittings.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.use("/api/bookings", bookings);
app.use("/api/sittings", sittings);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

await setBooksRight();
app.listen(process.env.PORT, () => console.log("The booking desk is open"));
