import express from "express";
import { trips } from "./routes/trips.js";
import { bookings } from "./routes/bookings.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api/trips", trips);
app.use("/api/bookings", bookings);

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The club office is open"));
