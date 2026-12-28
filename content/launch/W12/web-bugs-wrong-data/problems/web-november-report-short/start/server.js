import express from "express";
import { bookings } from "./routes/bookings.js";
import { report } from "./routes/report.js";

const app = express();
app.use(express.static("public"));
app.use("/api/bookings", bookings);
app.use("/api/report", report);

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The ground office is open"));
