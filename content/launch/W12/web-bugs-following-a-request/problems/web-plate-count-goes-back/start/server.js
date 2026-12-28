import express from "express";
import { bookings } from "./routes/bookings.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use("/api/bookings", bookings);

app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(error.status ?? 500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Caterers is open"));
