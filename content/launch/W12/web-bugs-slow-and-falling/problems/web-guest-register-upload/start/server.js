import express from "express";
import { registers } from "./routes/registers.js";
import { ops } from "./sender.js";

const app = express();
app.use(express.static("public"));

app.use("/api/registers", registers);
app.use("/ops", express.json(), ops);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("The register is open"));
