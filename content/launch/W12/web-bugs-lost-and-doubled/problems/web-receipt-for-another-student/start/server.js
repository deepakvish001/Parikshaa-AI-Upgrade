import express from "express";
import { fees } from "./routes/fees.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api", fees);

app.use((error, req, res, next) => {
  if (error.status) return res.status(error.status).json({ error: error.message });
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The fee counters are open"));
