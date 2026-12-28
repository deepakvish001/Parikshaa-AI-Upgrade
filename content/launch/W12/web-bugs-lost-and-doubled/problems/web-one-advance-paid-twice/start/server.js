import express from "express";
import { bookings } from "./routes/bookings.js";
import { payments } from "./routes/payments.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api/bookings", bookings);
app.use("/api/payments", payments);

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Caterers is open"));
