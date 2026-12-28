import { readFileSync } from "node:fs";
import cookieParser from "cookie-parser";
import express from "express";
import { account } from "./routes/account.js";
import { volunteers } from "./routes/volunteers.js";
import { signedIn, storekeeperOnly } from "./sessions.js";

const ledger = JSON.parse(readFileSync("data/ledger.json", "utf8"));

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());

app.use("/api/volunteers", volunteers);
app.get("/api/ledger", signedIn, storekeeperOnly, (req, res) => {
  res.json(ledger);
});
app.use("/api", account);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("The kitchen's register is open"));
