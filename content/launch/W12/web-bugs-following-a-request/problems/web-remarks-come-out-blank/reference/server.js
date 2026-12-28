import express from "express";
import { requestLog } from "./lib/request-log.js";
import { marks } from "./routes/marks.js";
import { remarks } from "./routes/remarks.js";
import { students } from "./routes/students.js";

const app = express();
app.use(requestLog);
app.use(express.static("public"));
app.use(express.json());

app.use("/api/students", students);
app.use("/api/remarks", remarks);
app.use("/api/marks", marks);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The body is not JSON" });
  }
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Sharma Classes is open"));
