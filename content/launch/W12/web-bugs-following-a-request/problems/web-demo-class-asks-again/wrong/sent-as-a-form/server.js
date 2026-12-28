import express from "express";
import { demos } from "./routes/demos.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));
app.use("/api/demos", demos);

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Sharma Classes is open"));
