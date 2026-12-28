import cookieParser from "cookie-parser";
import express from "express";
import { kitchen } from "./routes/kitchen.js";
import { stay } from "./routes/stay.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());

app.use("/stay", stay);
app.use("/kitchen", kitchen);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("Neem Tree House is open"));
