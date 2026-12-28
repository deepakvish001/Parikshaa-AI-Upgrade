import express from "express";
import { bookings } from "./routes/bookings.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api/bookings", bookings);

app.use((req, res) => {
  res.status(404).json({ error: `No such address: ${req.method} ${req.originalUrl}` });
});

app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Shivaji Ground is open"));
