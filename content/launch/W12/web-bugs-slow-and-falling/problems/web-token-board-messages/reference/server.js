import express from "express";
import { latest } from "./activity.js";
import "./messages.js";
import { ops } from "./ops.js";
import { tokens } from "./routes/tokens.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.use("/api/tokens", tokens);
app.get("/api/activity", (req, res) => res.json(latest()));
app.use("/ops", ops);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("The token board is on"));
