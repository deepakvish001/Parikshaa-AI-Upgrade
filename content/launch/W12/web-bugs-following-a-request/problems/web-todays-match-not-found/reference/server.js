import express from "express";
import { matches } from "./routes/matches.js";
import { screen } from "./routes/screen.js";

const app = express();
app.use(express.static("public"));
app.use("/api/matches", screen);
app.use("/api/matches", matches);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Shivaji Ground is open"));
